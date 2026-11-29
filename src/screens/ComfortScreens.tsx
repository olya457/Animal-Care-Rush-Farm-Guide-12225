import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Accordion,
  AnimalGrid,
  Button,
  Card,
  Chips,
  Choice,
  Heading,
  Hero,
  Label,
  Progress,
  Row,
  Screen,
  s,
} from '../components/ui';
import { animalById, comfortItems, improvements } from '../data/catalog';
import { useStorage } from '../storage/AppStorage';
import { inspectionSummary } from '../utils/assessment';
import { colors as c } from '../theme';
import type { Props } from '../navigation/types';
export function ComfortHome({ navigation }: Props<'Home'>) {
  return (
    <Screen
      title="Barn Comfort Checker"
      subtitle="Improve animals’ living environment."
      back={false}
    >
      <Row
        title="Learn more: articles & videos"
        subtitle="English guides · Saved resources"
        icon="▤"
        onPress={() =>
          navigation.navigate('LearningLibrary', { topic: 'Housing' })
        }
      />
      <Hero
        image={animalById('duck').image}
        title="Dry · Fresh air · Safe access"
        tag="Environment matters"
      />
      <Heading>Select housing</Heading>
      <AnimalGrid
        housing
        order={[
          'rabbit',
          'chicken',
          'horse',
          'duck',
          'goat',
          'sheep',
          'cow',
          'pig',
        ]}
        onSelect={id => navigation.navigate('Housing', { id })}
      />
    </Screen>
  );
}
export function HousingScreen({ route, navigation }: Props<'Housing'>) {
  const a = animalById(route.params.id);
  return (
    <Screen title={a.housing} subtitle={a.name + ' · Comfort dashboard'}>
      <Hero
        image={a.image}
        title="Inspect the environment as a whole"
        tag="Housing profile"
      />
      <Row
        title="Housing map"
        subtitle="Explore 7 key zones"
        icon="⌂"
        onPress={() => navigation.navigate('HousingMap', { id: a.id })}
      />
      <Row
        title="Start inspection"
        subtitle="5 guided checks"
        icon="✓"
        tone={c.pink}
        onPress={() => navigation.navigate('Inspection', { id: a.id })}
      />
      <Heading>Comfort categories</Heading>
      {comfortItems.map(item => (
        <Accordion key={item.name} title={item.name}>
          <Label muted>{item.tip}</Label>
          <Label muted>{a.housingTip}</Label>
        </Accordion>
      ))}
      <Row
        title="Housing Improvement Library"
        subtitle="Practical ways to improve comfort"
        onPress={() => navigation.navigate('Improvements', { id: a.id })}
      />
    </Screen>
  );
}
export function HousingMapScreen({ route }: Props<'HousingMap'>) {
  const a = animalById(route.params.id);
  const zones = [
    'Ventilation',
    a.id === 'chicken' ? 'Nesting boxes' : 'Resting area',
    'Feeding station',
    'Water station',
    'Bedding',
    a.id === 'chicken' ? 'Roosting perches' : 'Movement area',
    'Entrance',
  ];
  const [selected, setSelected] = useState(zones[0]);
  return (
    <Screen
      title="Interactive Housing Map"
      subtitle={a.housing + ' · Schematic floor plan'}
    >
      <View style={styles.plan}>
        <View style={styles.vent}>
          <Text style={s.small}>AIRFLOW ↓ ↓ ↓</Text>
        </View>
        <View style={styles.zones}>
          {zones.map((zone, i) => (
            <Pressable
              accessibilityLabel={zone}
              accessibilityState={{ selected: selected === zone }}
              key={zone}
              onPress={() => setSelected(zone)}
              style={[styles.zone, selected === zone && styles.active]}
            >
              <Text style={styles.marker}>{i + 1}</Text>
              <Text style={styles.zoneText}>{zone}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      <Chips items={zones} value={selected} onChange={setSelected} />
      <Card>
        <Text style={s.badge}>SELECTED ZONE</Text>
        <Heading>{selected}</Heading>
        <Heading>Why it matters</Heading>
        <Label muted>
          This area supports safe daily access, comfort and species-appropriate
          behavior.
        </Label>
        <Heading>What to check</Heading>
        <Label muted>
          Check cleanliness, access, damage and crowding. Inspect this zone
          without disturbing or trapping animals.
        </Label>
        <Heading>Improvement tips</Heading>
        <Label muted>
          {selected === 'Ventilation'
            ? comfortItems[0].tip
            : selected === 'Water station'
            ? comfortItems[2].tip
            : selected === 'Bedding'
            ? comfortItems[1].tip
            : a.housingTip}
        </Label>
        <Label muted>Adapt this schematic to your actual housing layout.</Label>
      </Card>
    </Screen>
  );
}
export function InspectionScreen({ route }: Props<'Inspection'>) {
  const a = animalById(route.params.id);
  const { state, update } = useStorage();
  const answers = state.inspections[a.id] ?? [-1, -1, -1, -1, -1];
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const summary = inspectionSummary(answers);
  const current = comfortItems[step];
  const select = (i: number) => {
    update({
      inspections: {
        ...state.inspections,
        [a.id]: answers.map((v, j) => (j === step ? i : v)),
      },
    });
  };
  const restart = () => {
    update({
      inspections: { ...state.inspections, [a.id]: [-1, -1, -1, -1, -1] },
    });
    setDone(false);
    setStep(0);
  };
  return (
    <Screen
      title={done ? 'Comfort Results' : 'Comfort Inspection'}
      subtitle={a.housing + (done ? '' : ' · ' + (step + 1) + ' of 5')}
    >
      {done ? (
        <>
          <Card>
            <Text style={s.badge}>AREAS CHECKED</Text>
            <Heading>
              {summary.total} ·{' '}
              {summary.problems
                ? 'Problems detected'
                : summary.attention
                ? 'A few improvements'
                : 'All checked areas are good'}
            </Heading>
          </Card>
          <View style={s.actions}>
            {[
              ['Good', summary.good, c.green],
              ['Attention', summary.attention, c.gold],
              ['Problems', summary.problems, c.red],
            ].map(([label, count, color]) => (
              <Card key={label} style={s.flex}>
                <Text style={[s.count, { color: String(color) }]}>{count}</Text>
                <Text style={s.small}>{label}</Text>
              </Card>
            ))}
          </View>
          <Heading>Priority recommendations</Heading>
          {comfortItems.map((item, i) =>
            answers[i] > 0 ? (
              <Card key={item.name}>
                <Text style={{ color: answers[i] === 2 ? c.red : c.gold }}>
                  {item.name}:{' '}
                  {answers[i] === 2 ? 'problem' : 'needs attention'}
                </Text>
                <Label muted>{item.tip}</Label>
                <Label muted>{a.housingTip}</Label>
              </Card>
            ) : null,
          )}
          {summary.good === 5 && (
            <Label muted>
              Continue regular inspections and respond to changes in weather and
              animal needs.
            </Label>
          )}
          <Button title="Restart inspection" onPress={restart} />
        </>
      ) : (
        <>
          <Progress value={(step + 1) / 5} />
          <View style={s.center}>
            <Text style={s.badge}>CHECK 0{step + 1}</Text>
            <Text style={s.largeIcon}>⌂</Text>
            <Heading>{current.name}</Heading>
            <Label muted>Choose the current condition.</Label>
          </View>
          {current.options.map((option, i) => (
            <Choice
              title={['Good', 'Needs attention', 'Problem'][i]}
              subtitle={option}
              key={option}
              selected={answers[step] === i}
              onPress={() => select(i)}
            />
          ))}
          <View style={s.actions}>
            {step > 0 && (
              <Button
                title="Previous"
                secondary
                onPress={() => setStep(step - 1)}
              />
            )}
            <Button
              disabled={answers[step] < 0}
              title={step === 4 ? 'View results' : 'Next'}
              onPress={() => (step === 4 ? setDone(true) : setStep(step + 1))}
            />
          </View>
          <Button title="Reset check" secondary onPress={restart} />
        </>
      )}
    </Screen>
  );
}
export function ImprovementsScreen({
  route,
  navigation,
}: Props<'Improvements'>) {
  const a = animalById(route.params.id);
  return (
    <Screen title="Housing Improvements" subtitle={a.housing}>
      {improvements.map((title, i) => (
        <Row
          key={title}
          title={title}
          onPress={() =>
            navigation.navigate('Article', {
              title,
              imageId: a.id,
              subtitle: a.housing,
              sections: [
                {
                  title: '1 · Inspect',
                  body: 'Observe the area and identify contamination, damage, access problems or environmental changes.',
                },
                {
                  title: '2 · Improve',
                  body: [
                    comfortItems[0].tip,
                    comfortItems[1].tip,
                    'Provide suitable lighting for safe movement, daily routines and a regular resting period.',
                    comfortItems[2].tip,
                    'Keep feeding areas clean and accessible. Remove spoiled feed and repair damaged equipment.',
                    comfortItems[4].tip,
                    'Provide shelter from wind and moisture, dry resting bedding and reliable unfrozen water.',
                  ][i],
                },
                { title: '3 · Adapt to your animals', body: a.housingTip },
                {
                  title: 'Common mistakes',
                  body: 'Changing the environment without checking how animals respond, leaving hazards in access routes, or postponing maintenance.',
                },
              ],
            })
          }
        />
      ))}
    </Screen>
  );
}
const styles = StyleSheet.create({
  plan: {
    borderWidth: 3,
    borderColor: c.border,
    backgroundColor: c.background,
    borderRadius: 18,
    padding: 14,
  },
  vent: {
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 2,
    borderColor: c.accent,
    marginBottom: 14,
  },
  zones: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  zone: {
    width: '46%',
    flexGrow: 1,
    minHeight: 90,
    backgroundColor: c.card,
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
    gap: 8,
  },
  active: { borderColor: c.pink, backgroundColor: c.selected },
  marker: {
    color: c.buttonText,
    backgroundColor: c.accent,
    borderRadius: 12,
    width: 24,
    height: 24,
    textAlign: 'center',
    lineHeight: 24,
  },
  zoneText: { color: c.text, fontSize: 12, textAlign: 'center' },
});
