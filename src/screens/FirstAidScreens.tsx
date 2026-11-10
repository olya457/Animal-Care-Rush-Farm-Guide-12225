import React, { useState } from 'react';
import { Alert, Linking, Text, View } from 'react-native';
import {
  Accordion,
  AnimalGrid,
  Button,
  Card,
  Chips,
  Field,
  Heading,
  Hero,
  Label,
  Progress,
  Row,
  Screen,
  s,
} from '../components/ui';
import { animalById } from '../data/catalog';
import { editorialImages, type EditorialImage } from '../data/assets';
import emergencies from '../data/emergencies.json';
import kit from '../data/kit.json';
import { useStorage } from '../storage/AppStorage';
import { colors as c } from '../theme';
import type { AppNavigation, Props } from '../navigation/types';
function useVetCall(navigation: AppNavigation) {
  const { state } = useStorage();
  return () => {
    const phone = state.vetPhone.replace(/[^+\d]/g, '');
    if (!phone) {
      navigation.navigate('Settings');
      return;
    }
    Linking.openURL('tel:' + phone).catch(() =>
      Alert.alert('Call your veterinarian', state.vetPhone),
    );
  };
}
export function FirstAidHome({ navigation }: Props<'Home'>) {
  return (
    <Screen
      title="First Aid & Safety"
      subtitle="Prepare for unexpected situations."
      back={false}
    >
      <Row
        title="Learn more: articles & videos"
        subtitle="English guides · Saved resources"
        icon="▤"
        onPress={() =>
          navigation.navigate('LearningLibrary', { topic: 'First aid' })
        }
      />
      <Card style={s.warningCard}>
        <Text style={s.warningTitle}>
          ✚ Contact a veterinarian immediately in an emergency
        </Text>
        <Label muted>
          Severe breathing difficulty, collapse, uncontrolled bleeding or
          unresponsiveness needs urgent help.
        </Label>
      </Card>
      <Heading>Emergency guidance</Heading>
      {emergencies.map((item, index) => (
        <Row
          title={item.name}
          subtitle={item.description.split('.')[0]}
          key={item.name}
          tone={c.red}
          icon="△"
          onPress={() => navigation.navigate('EmergencySelect', { index })}
        />
      ))}
      <Heading>Be prepared</Heading>
      <Row
        title="Veterinary first aid kit"
        subtitle="Essential supplies and safe storage"
        onPress={() => navigation.navigate('Kit')}
      />
      <Row
        title="Preparation checklist"
        subtitle="Review your emergency readiness"
        icon="✓"
        onPress={() =>
          navigation.navigate('Checklist', { kind: 'preparation' })
        }
      />
      <Row
        title="Veterinary contact"
        subtitle="Add your own contact and farm address"
        onPress={() => navigation.navigate('Settings')}
      />
      <Label muted>
        Educational safety guidance. This guide does not diagnose conditions,
        prescribe medication or replace veterinary care.
      </Label>
    </Screen>
  );
}
export function EmergencySelectScreen({
  route,
  navigation,
}: Props<'EmergencySelect'>) {
  return (
    <Screen
      title={emergencies[route.params.index].name}
      subtitle="Select the animal involved"
    >
      <Card>
        <Label muted>
          Keep yourself and others safe. Injured or frightened animals may react
          unpredictably.
        </Label>
      </Card>
      <AnimalGrid
        onSelect={id =>
          navigation.navigate('Emergency', { id, index: route.params.index })
        }
      />
    </Screen>
  );
}
export function EmergencyScreen({ route, navigation }: Props<'Emergency'>) {
  const { id, index } = route.params;
  const a = animalById(id);
  const item = emergencies[index];
  const [climate, setClimate] = useState('Heat');
  const call = useVetCall(navigation);
  return (
    <Screen title={item.name} subtitle={a.name + ' · Emergency overview'}>
      <Hero
        image={
          editorialImages[
            (
              [
                'veterinary',
                'wound',
                'shade',
                'hoof',
                'sheepHealth',
                'veterinary',
              ] as EditorialImage[]
            )[index]
          ]
        }
        title="Veterinary assessment may be needed"
        tag="Safety first"
      />
      <Card style={s.warningBorder}>
        <Text style={s.warningSubtitle}>{item.urgency}</Text>
        <Label muted>{item.description}</Label>
      </Card>
      <Button title="Call veterinarian" onPress={call} />
      {index === 2 && (
        <Chips items={['Heat', 'Cold']} value={climate} onChange={setClimate} />
      )}
      <Heading>Warning signs</Heading>
      {(index === 2 && climate === 'Cold'
        ? [
            'Shivering where applicable.',
            'Marked weakness or unusual inactivity.',
            'Difficulty standing or reduced responsiveness.',
            'Exposure to wet and cold conditions.',
          ]
        : item.signs
      )
        .filter(line => !line.includes('—'))
        .map((sign, i) => (
          <Label key={i} muted>
            • {sign}
          </Label>
        ))}
      <Heading>Animal-specific considerations</Heading>
      <Card>
        <Label muted>{a.emergency}</Label>
      </Card>
      <Row
        title="Step-by-step safety guide"
        subtitle={(index === 2 ? 5 : item.steps.length) + ' safety steps'}
        onPress={() =>
          navigation.navigate('SafetyGuide', { id, index, climate })
        }
      />
      <Row
        title="What NOT to do"
        icon="△"
        tone={c.red}
        onPress={() =>
          navigation.navigate('Article', {
            title: 'What NOT to Do',
            subtitle: item.name,
            sections: [
              {
                title: 'Avoid actions that may cause more harm',
                body: item.avoid,
              },
            ],
          })
        }
      />
    </Screen>
  );
}
export function SafetyGuideScreen({ route, navigation }: Props<'SafetyGuide'>) {
  const source = emergencies[route.params.index];
  const item = {
    ...source,
    steps:
      route.params.index === 2
        ? source.steps.slice(
            route.params.climate === 'Cold' ? 5 : 0,
            route.params.climate === 'Cold' ? 10 : 5,
          )
        : source.steps,
  };
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const call = useVetCall(navigation);
  const current = item.steps[step];
  return (
    <Screen
      title={done ? 'Safety Steps Reviewed' : 'Safety Guide'}
      subtitle={
        item.name +
        (done ? '' : ' · Step ' + (step + 1) + ' of ' + item.steps.length)
      }
    >
      {done ? (
        <View style={s.center}>
          <Text style={s.success}>✓</Text>
          <Heading>Continue following veterinary instructions</Heading>
          <Label muted>
            You reviewed the safety guide. Monitor the animal and report changes
            to your veterinarian.
          </Label>
          <Button
            title="Return to overview"
            onPress={() => navigation.goBack()}
          />
        </View>
      ) : (
        <>
          <Progress value={(step + 1) / item.steps.length} />
          <View style={s.center}>
            <Text style={s.badge}>
              STEP {String(step + 1).padStart(2, '0')}
            </Text>
            <Text style={s.largeIcon}>✚</Text>
            <Heading>{current.title}</Heading>
            <Label muted>{current.body}</Label>
          </View>
          <Card>
            <Label muted>
              Keep yourself safe. This guide does not replace examination or
              treatment by a veterinarian.
            </Label>
          </Card>
          <View style={s.actions}>
            {step > 0 && (
              <Button
                title="Previous"
                secondary
                onPress={() => setStep(step - 1)}
              />
            )}
            <Button
              title={
                step === item.steps.length - 1 ? 'Finish guide' : 'Next step'
              }
              onPress={() =>
                step === item.steps.length - 1
                  ? setDone(true)
                  : setStep(step + 1)
              }
            />
          </View>
          <Button title="Call veterinarian" secondary onPress={call} />
        </>
      )}
    </Screen>
  );
}
const kitImages: Record<string, EditorialImage> = {
  'Disposable Gloves': 'gloves',
  'Sterile Gauze': 'gauze',
  'Clean Bandages': 'bandage',
  'Digital Thermometer': 'thermometer',
  'Saline Solution': 'saline',
  'Clean Towels': 'towels',
  'First Aid Bag': 'bag',
  'Emergency Contact Card': 'veterinary',
};
export function KitScreen({ navigation }: Props<'Kit'>) {
  return (
    <Screen
      title="Veterinary First Aid Kit"
      subtitle="Safe emergency preparation"
    >
      {kit.map(item => (
        <Row
          key={item.name}
          title={item.name}
          image={editorialImages[kitImages[item.name]]}
          subtitle={item.purpose}
          onPress={() =>
            navigation.navigate('Article', {
              title: item.name,
              editorialImage: kitImages[item.name],
              subtitle: 'First aid kit reference',
              sections: [
                { title: 'Purpose', body: item.purpose },
                {
                  title: 'Safe usage notes',
                  body: 'Use only when appropriate for the species and when handling is safe. Follow veterinary and manufacturer instructions.',
                },
                { title: 'Storage & replacement', body: item.storage },
              ],
            })
          }
        />
      ))}
    </Screen>
  );
}
export function SettingsScreen() {
  const { state, update } = useStorage();
  const [name, setName] = useState(state.vetName);
  const [phone, setPhone] = useState(state.vetPhone);
  const [address, setAddress] = useState(state.farmAddress);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const save = async () => {
    if (
      phone &&
      (!/^[+\d\s().-]+$/.test(phone) || phone.replace(/\D/g, '').length < 5)
    ) {
      setError('Enter a valid veterinary phone number.');
      return;
    }
    setError('');
    setSaved(
      await update({
        vetName: name.trim(),
        vetPhone: phone.trim(),
        farmAddress: address.trim(),
      }),
    );
  };
  return (
    <Screen title="Settings" subtitle="Your farm and emergency contacts">
      <Heading>Veterinary contact</Heading>
      <Label muted>Veterinarian or practice name</Label>
      <Field
        value={name}
        onChangeText={v => {
          setName(v);
          setSaved(false);
        }}
        placeholder="Enter veterinarian name"
      />
      <Label muted>Phone number</Label>
      <Field
        value={phone}
        onChangeText={v => {
          setPhone(v);
          setSaved(false);
        }}
        placeholder="Enter veterinary phone number"
        phone
      />
      <Heading>Farm address</Heading>
      <Field
        value={address}
        onChangeText={v => {
          setAddress(v);
          setSaved(false);
        }}
        placeholder="Enter address and access instructions"
        multiline
      />
      {!!error && <Text style={{ color: c.red }}>{error}</Text>}
      <Button
        title={saved ? 'Saved' : 'Save details'}
        onPress={() => {
          save();
        }}
      />
      <Accordion title="About Animal Care Rush Farm">
        Practical educational care guidance for eight farm animal species. Your
        contacts, notes and checklists are stored on this device.
      </Accordion>
      <Accordion title="Safety information">
        This app does not diagnose illness or prescribe treatment. For serious
        or worsening signs, contact a veterinarian. Do not administer medication
        without appropriate professional instructions.
      </Accordion>
      <Button
        title="Replay introduction"
        secondary
        onPress={() => {
          update({ onboarded: false });
        }}
      />
    </Screen>
  );
}
