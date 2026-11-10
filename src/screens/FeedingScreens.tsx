import React, { useState } from 'react';
import { Text } from 'react-native';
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
  Row,
  Screen,
  s,
} from '../components/ui';
import { animalById, feedMistakes, routine } from '../data/catalog';
import feedsData from '../data/feeds.json';
import stages from '../data/stages.json';
import { assessFeed, extraFoods } from '../utils/assessment';
import { colors as c } from '../theme';
import type { Props } from '../navigation/types';
type Feed = {
  name: string;
  category: string;
  'Nutritional Role': string;
  'Feeding Considerations': string;
  'Potential Risks': string;
  'Storage Tips': string;
  'Suitable Animals'?: string;
};
const feeds = feedsData as Feed[];
const categories = [...new Set(feeds.map(f => f.category))];
export function FeedingHome({ navigation }: Props<'Home'>) {
  return (
    <Screen
      title="Smart Feeding Guide"
      subtitle="Explore feed and animal nutrition."
      back={false}
    >
      <Row
        title="Learn more: articles & videos"
        subtitle="English guides · Saved resources"
        icon="▤"
        onPress={() =>
          navigation.navigate('LearningLibrary', { topic: 'Feeding' })
        }
      />
      <Hero
        image={animalById('sheep').image}
        title="Fresh feed. Clean water. Gradual changes."
        tag="Feeding essentials"
      />
      <Heading>Feeding tools</Heading>
      <Row
        title="Feed Type Explorer"
        subtitle="Forage, grains, greens, minerals and more"
        onPress={() => navigation.navigate('FeedLibrary')}
      />
      <Row
        title="Feeding Stage Guide"
        subtitle="Nutrition considerations across life stages"
        icon="⌁"
        tone={c.pink}
        onPress={() => navigation.navigate('FeedBuilder', { mode: 'stage' })}
      />
      <Row
        title="Feed Safety Checker"
        subtitle="Review species-specific feed guidance"
        icon="✓"
        tone={c.gold}
        onPress={() => navigation.navigate('FeedBuilder', { mode: 'safety' })}
      />
      <Row
        title="Feeding Routine"
        subtitle="A practical morning-to-evening guide"
        icon="◷"
        tone={c.green}
        onPress={() => navigation.navigate('FeedBuilder', { mode: 'routine' })}
      />
      <Heading>Feed library</Heading>
      {categories.map(cat => (
        <Row
          key={cat}
          title={cat}
          subtitle={feeds
            .filter(f => f.category === cat)
            .map(f => f.name)
            .join(' · ')}
          onPress={() => navigation.navigate('FeedLibrary')}
        />
      ))}
      <Heading>Common feeding mistakes</Heading>
      {feedMistakes.map(([title, body]) => (
        <Accordion key={title} title={title}>
          {body}
        </Accordion>
      ))}
    </Screen>
  );
}
export function FeedLibraryScreen({ navigation }: Props<'FeedLibrary'>) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const filtered = feeds.filter(
    f =>
      (category === 'All' || category === f.category) &&
      f.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <Screen title="Feed Type Explorer" subtitle="Select a feed to learn more">
      <Chips
        items={['All', ...categories]}
        value={category}
        onChange={setCategory}
      />
      <Field
        placeholder="Search feed"
        value={search}
        onChangeText={setSearch}
      />
      <Heading>{category === 'All' ? 'Feed catalog' : category}</Heading>
      {filtered.map(f => (
        <Row
          key={f.name}
          title={f.name}
          subtitle={f.category}
          onPress={() => navigation.navigate('FeedDetail', { name: f.name })}
        />
      ))}
      {!filtered.length && <Label muted>No matching feeds.</Label>}
    </Screen>
  );
}
export function FeedDetailScreen({ route }: Props<'FeedDetail'>) {
  const f = feeds.find(item => item.name === route.params.name)!;
  return (
    <Screen title={f.name} subtitle={f.category + ' · Feed reference'}>
      <Card>
        <Text style={s.badge}>{f.category.toUpperCase()}</Text>
        <Heading>{f.name}</Heading>
        <Label muted>
          {f['Suitable Animals'] ??
            'Choose a product labeled for your species and life stage.'}
        </Label>
      </Card>
      {(
        [
          'Nutritional Role',
          'Feeding Considerations',
          'Potential Risks',
          'Storage Tips',
        ] as const
      ).map((key, i) => (
        <Accordion key={key} title={key} open={i === 0}>
          {f[key]}
        </Accordion>
      ))}
      <Label muted>
        Feed suitability depends on species, age, condition and the complete
        diet.
      </Label>
    </Screen>
  );
}
export function FeedBuilderScreen({ route, navigation }: Props<'FeedBuilder'>) {
  const { mode } = route.params;
  const [id, setId] = useState<string>();
  const [stage, setStage] = useState<string>();
  const [feed, setFeed] = useState<string>();
  const [search, setSearch] = useState('');
  const names = [...feeds.map(f => f.name), ...extraFoods];
  return (
    <Screen
      title={
        mode === 'stage'
          ? 'Feeding Stage Guide'
          : mode === 'safety'
          ? 'Feed Safety Checker'
          : 'Build a Feeding Routine'
      }
      subtitle="Choose an animal and its current life stage"
    >
      <Heading>1 Select animal</Heading>
      <AnimalGrid selected={id} onSelect={setId} />
      <Heading>2 Select life stage</Heading>
      <Chips
        items={stages.map(v => v.name)}
        value={stage}
        onChange={setStage}
      />
      {mode === 'safety' && (
        <>
          <Heading>3 Select feed</Heading>
          <Field
            placeholder={`Search ${names.length} feed items`}
            value={search}
            onChangeText={setSearch}
          />
          <Chips
            items={names.filter(n =>
              n.toLowerCase().includes(search.toLowerCase()),
            )}
            value={feed}
            onChange={setFeed}
          />
          {!names.some(n => n.toLowerCase().includes(search.toLowerCase())) && (
            <Label muted>No matching items.</Label>
          )}
        </>
      )}
      <Button
        disabled={!id || !stage || (mode === 'safety' && !feed)}
        title={
          mode === 'safety'
            ? 'Check considerations'
            : mode === 'stage'
            ? 'View feeding profile'
            : 'View daily routine'
        }
        onPress={() => {
          if (id && stage) {
            navigation.navigate('FeedResult', {
              id,
              mode,
              selection: mode === 'safety' ? `${stage}|${feed}` : stage,
            });
          }
        }}
      />
    </Screen>
  );
}
export function FeedResultScreen({ route, navigation }: Props<'FeedResult'>) {
  const { id, mode, selection } = route.params;
  const a = animalById(id);
  const [life, food] = selection.split('|');
  const stage = stages.find(st => st.name === life)!;
  const result = mode === 'safety' ? assessFeed(id, food, life) : null;
  const feed = feeds.find(f => f.name === food);
  return (
    <Screen
      title={
        mode === 'safety'
          ? 'Feed Safety Guidance'
          : mode === 'routine'
          ? a.name + ' Feeding Routine'
          : life + ' ' + a.name
      }
      subtitle={life + ' · ' + a.name}
    >
      {mode === 'safety' && result ? (
        <>
          <Card>
            <Text style={[s.largeIcon, { color: c[result.level] }]}>
              {result.level === 'red' ? '△' : '✓'}
            </Text>
            <Text style={s.badge}>{food}</Text>
            <Heading>{result.status}</Heading>
            <Label muted>{result.description}</Label>
          </Card>
          {feed && (
            <>
              <Accordion title="Nutritional role" open>
                {feed['Nutritional Role']}
              </Accordion>
              <Accordion title="Feeding considerations">
                {feed['Feeding Considerations']}
              </Accordion>
              <Accordion title="Potential risks">
                {feed['Potential Risks']}
              </Accordion>
              <Accordion title="Storage tips">{feed['Storage Tips']}</Accordion>
            </>
          )}
          <Card>
            <Label muted>
              This guide does not determine a safe serving size or replace a
              species-specific feeding plan.
            </Label>
          </Card>
          <Button
            title="Check another feed"
            onPress={() => navigation.goBack()}
          />
        </>
      ) : (
        <>
          <Hero
            image={a.image}
            title={
              mode === 'routine'
                ? 'Consistent checks throughout the day'
                : stage.title
            }
            tag="Life-stage guide"
          />
          <Accordion title="Main nutritional considerations" open>
            {life === 'Newborn'
              ? ['chicken', 'duck'].includes(id)
                ? 'Newly hatched poultry need species-appropriate starter feed and water. Observe normal feeding, warmth and activity.'
                : 'Newborn mammals require a species-specific plan for nursing, appropriate milk and timely neonatal care. Feeding difficulties or weakness need prompt professional attention.'
              : stage.description}
          </Accordion>
          <Accordion title="Key considerations">
            {stage.considerations}
          </Accordion>
          <Accordion title="Common mistakes">{stage.mistakes}</Accordion>
          <Accordion title="Signs needing veterinary attention">
            {a.emergency}
          </Accordion>
          {mode === 'routine' && (
            <>
              {routine.map(r => (
                <Card key={r.name}>
                  <Text style={s.badge}>{r.name.toUpperCase()}</Text>
                  <Heading>{r.name}</Heading>
                  <Label muted>{r.description}</Label>
                  {r.steps.map((step, i) => (
                    <Row
                      title={step}
                      icon={String(i + 1)}
                      key={step}
                      onPress={() =>
                        navigation.navigate('Article', {
                          title: step,
                          imageId: id,
                          sections: [
                            { title: 'Daily observation', body: r.description },
                            {
                              title:
                                'For ' +
                                life.toLowerCase() +
                                ' ' +
                                a.name.toLowerCase(),
                              body: stage.considerations,
                            },
                          ],
                        })
                      }
                    />
                  ))}
                </Card>
              ))}
              <Label muted>
                These are observation periods, not universal feeding times.
                Follow your animal’s established feeding plan.
              </Label>
            </>
          )}
        </>
      )}
    </Screen>
  );
}
