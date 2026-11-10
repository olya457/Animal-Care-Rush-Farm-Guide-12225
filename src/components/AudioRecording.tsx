import React, { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import {
  pick,
  types,
  keepLocalCopy,
  isErrorWithCode,
  errorCodes,
} from '@react-native-documents/picker';
import Sound from 'react-native-sound';
import { Button, Card, Label } from './ui';
import { useStorage } from '../storage/AppStorage';
export function AudioRecording({ recordingKey }: { recordingKey: string }) {
  const { state, update } = useStorage();
  const saved = state.recordings[recordingKey];
  const player = useRef<Sound | null>(null);
  const [playing, setPlaying] = useState(false);
  const focused = useIsFocused();
  useEffect(() => {
    if (!focused) {
      player.current?.stop();
      setPlaying(false);
    }
    return () => {
      player.current?.release();
      player.current = null;
    };
  }, [focused]);
  const importFile = async () => {
    try {
      const [file] = await pick({
        type: [types.audio],
        allowMultiSelection: false,
      });
      const [copy] = await keepLocalCopy({
        files: [
          {
            uri: file.uri,
            fileName: Date.now() + '-' + (file.name ?? 'recording.m4a'),
          },
        ],
        destination: 'documentDirectory',
      });
      if (copy.status === 'error') {
        throw new Error(copy.copyError);
      }
      player.current?.release();
      player.current = null;
      setPlaying(false);
      await update({
        recordings: {
          ...state.recordings,
          [recordingKey]: {
            uri: copy.localUri,
            name: file.name ?? 'Audio recording',
          },
        },
      });
    } catch (error) {
      if (
        isErrorWithCode(error) &&
        error.code === errorCodes.OPERATION_CANCELED
      ) {
        return;
      }
      Alert.alert(
        'Unable to import recording',
        'Please select a supported audio file from your device.',
      );
    }
  };
  const play = () => {
    if (playing) {
      player.current?.stop();
      setPlaying(false);
      return;
    }
    if (!saved) {
      return;
    }
    player.current?.release();
    const sound = new Sound(
      decodeURIComponent(saved.uri.replace('file://', '')),
      '',
      error => {
        if (error) {
          Alert.alert(
            'Unable to play',
            'The recording could not be opened. Please import it again.',
          );
          return;
        }
        setPlaying(true);
        sound.play(success => {
          setPlaying(false);
          if (!success) {
            Alert.alert(
              'Playback interrupted',
              'Try playing the recording again.',
            );
          }
        });
      },
    );
    player.current = sound;
  };
  return (
    <Card>
      <Label muted>
        {saved ? saved.name : 'Add your own real recording for this sound.'}
      </Label>
      {saved && (
        <Button
          title={playing ? 'Stop recording' : 'Play recording'}
          onPress={play}
        />
      )}
      <Button
        title={saved ? 'Replace recording' : 'Import recording'}
        secondary
        onPress={importFile}
      />
    </Card>
  );
}
