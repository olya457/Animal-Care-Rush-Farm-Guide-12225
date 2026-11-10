import React, { useState } from 'react';
import { Alert, Linking, Share, StyleSheet, Text, View } from 'react-native';
import {
  Button,
  Card,
  Chips,
  Field,
  Heading,
  Hero,
  Label,
  Row,
  Screen,
  s,
} from '../components/ui';
import { AdaptiveColumns } from '../components/AdaptiveColumns';
import { learningImages } from '../data/assets';
import {
  filterLearning,
  learningResources,
  learningTopics,
  type LearningResource,
} from '../data/learning';
import { useStorage } from '../storage/AppStorage';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { Reveal } from '../components/Motion';
import type { Props } from '../navigation/types';
async function openResource(url: string) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(
      'Unable to open resource',
      'Check your connection or open this link in your browser.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Share link',
          onPress: () => {
            Share.share({ message: url }).catch(() => {});
          },
        },
      ],
    );
  }
}
function ResourceContent({ resource }: { resource: LearningResource }) {
  const { state, update } = useStorage();
  const saved = state.learningSaved.includes(resource.id);
  const read = state.learningRead.includes(resource.id);
  return (
    <View style={styles.detail}>
      <Hero
        image={learningImages[resource.image]}
        title={resource.title}
        tag={`${resource.format} · ${resource.duration}`}
        height={220}
      />
      <Label muted>{resource.publisher} · English</Label>
      <Label>{resource.summary}</Label>
      <View style={s.actions}>
        <Button
          secondary
          title={saved ? '★ Saved' : '☆ Save for later'}
          onPress={() =>
            update({
              learningSaved: saved
                ? state.learningSaved.filter(id => id !== resource.id)
                : [...state.learningSaved, resource.id],
            })
          }
        />
        <Button
          secondary
          title={read ? '✓ Reviewed' : 'Mark reviewed'}
          onPress={() =>
            update({
              learningRead: read
                ? state.learningRead.filter(id => id !== resource.id)
                : [...state.learningRead, resource.id],
            })
          }
        />
      </View>
      {resource.sections?.map(section => (
        <Card key={section.title}>
          <Heading>{section.title}</Heading>
          <Label muted>{section.body}</Label>
        </Card>
      ))}
      {resource.url && (
        <>
          <Card>
            <Text style={s.badge}>
              {resource.format === 'Video'
                ? 'WATCH IN ENGLISH'
                : 'EXPERT READING'}
            </Text>
            <Label muted>
              Opens on the publisher’s website or in your browser. Internet
              access is required.
            </Label>
            <Button
              title={
                resource.format === 'Video'
                  ? 'Open video  ↗'
                  : 'Read article  ↗'
              }
              onPress={() => openResource(resource.url!)}
            />
          </Card>
          {resource.sourceUrl && (
            <Button
              title="Publisher’s training library ↗"
              secondary
              onPress={() => openResource(resource.sourceUrl!)}
            />
          )}
          <Button
            title="Share resource"
            secondary
            onPress={() => {
              Share.share({
                message: resource.title + '\n' + resource.url,
              }).catch(() =>
                Alert.alert('Unable to share', 'Please try again.'),
              );
            }}
          />
        </>
      )}
      <Label muted>
        Educational information. Follow your veterinarian’s advice for an
        individual animal.
      </Label>
    </View>
  );
}
export function LearningLibraryScreen({
  route,
  navigation,
}: Props<'LearningLibrary'>) {
  const { state } = useStorage();
  const layout = useResponsiveLayout();
  const dual =
    layout.width - (layout.width >= 760 ? 88 : 0) - layout.padding * 2 >= 640;
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<string>(route.params?.topic ?? 'All');
  const [format, setFormat] = useState('All formats');
  const [collection, setCollection] = useState('All resources');
  const [selected, setSelected] = useState<string>();
  const items = filterLearning(
    query,
    topic,
    format,
    collection === 'Saved',
    state.learningSaved,
  );
  const preview = items.find(item => item.id === selected) ?? items[0];
  return (
    <Screen
      title="Farm Learning Library"
      subtitle="English guides, articles and videos"
    >
      <Field
        value={query}
        onChangeText={setQuery}
        placeholder="Search care, nutrition, housing…"
      />
      <Chips items={[...learningTopics]} value={topic} onChange={setTopic} />
      <Chips
        items={['All formats', 'Guide', 'Article', 'Video']}
        value={format}
        onChange={setFormat}
      />
      <Chips
        items={['All resources', 'Saved']}
        value={collection}
        onChange={setCollection}
      />
      <Label muted>
        {items.length} resources · {state.learningRead.length} reviewed
      </Label>
      <AdaptiveColumns wide={dual}>
        <View style={styles.list}>
          {items.map(item => (
            <Row
              key={item.id}
              icon={
                item.format === 'Video'
                  ? '▷'
                  : item.format === 'Guide'
                  ? '▤'
                  : '↗'
              }
              title={item.title}
              subtitle={`${item.format} · ${item.topic} · ${item.duration}${
                state.learningSaved.includes(item.id) ? ' · ★' : ''
              }`}
              onPress={() => {
                setSelected(item.id);
                if (!dual) {
                  navigation.navigate('LearningDetail', { id: item.id });
                }
              }}
            />
          ))}
          {!items.length && (
            <Card>
              <Heading>
                {collection === 'Saved'
                  ? 'No saved resources yet'
                  : 'No matching resources'}
              </Heading>
              <Label muted>
                {collection === 'Saved'
                  ? 'Save an article or video to find it here.'
                  : 'Try another topic, format or search term.'}
              </Label>
              <Button
                title="Show all resources"
                secondary
                onPress={() => {
                  setQuery('');
                  setTopic('All');
                  setFormat('All formats');
                  setCollection('All resources');
                }}
              />
            </Card>
          )}
        </View>
        {dual && preview && (
          <Reveal key={preview.id}>
            <ResourceContent resource={preview} />
          </Reveal>
        )}
      </AdaptiveColumns>
    </Screen>
  );
}
export function LearningDetailScreen({ route }: Props<'LearningDetail'>) {
  const resource = learningResources.find(item => item.id === route.params.id);
  return (
    <Screen
      title={resource?.format === 'Video' ? 'Watch & Learn' : 'Learning Guide'}
      subtitle="Farm Learning Library"
    >
      {resource ? (
        <ResourceContent resource={resource} />
      ) : (
        <Label muted>This resource is not available.</Label>
      )}
    </Screen>
  );
}
const styles = StyleSheet.create({ list: { gap: 12 }, detail: { gap: 14 } });
