import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  Accordion,
  AnimalGrid,
  Button,
  Card,
  Field,
  Heading,
  Hero,
  Label,
  Progress,
  Row,
  Screen,
  Chips,
  s,
} from '../components/ui';
import { animalById, careTasks, preparation } from '../data/catalog';
import { useStorage } from '../storage/AppStorage';
import { editorialImages } from '../data/assets';
import { colors as c } from '../theme';
import type { Props } from '../navigation/types';
export function CareHome({ navigation }: Props<'Home'>) {
  const [search, setSearch] = useState('');
  return (
    <Screen
      title="Animal Care Explorer"
      subtitle="Practical care for every animal."
      back={false}
    >
      <Row
        title="Learn more: articles & videos"
        subtitle="English guides · Saved resources"
        icon="▤"
        onPress={() =>
          navigation.navigate('LearningLibrary', { topic: 'Daily care' })
        }
      />
      <Hero
        image={animalById('cow').image}
        title="Observe small changes early"
        tag="Daily care starts here"
      />
      <Field
        placeholder="Search animals"
        value={search}
        onChangeText={setSearch}
      />
      <Heading>Choose an animal</Heading>
      <AnimalGrid
        search={search}
        onSelect={id => navigation.navigate('Animal', { id })}
      />
      <Card>
        <Text style={s.badge}>✧ CARE PRINCIPLE</Text>
        <Label muted>
          Consistent observation helps you notice meaningful changes in
          appetite, movement, and environment.
        </Label>
      </Card>
    </Screen>
  );
}
export function AnimalScreen({ route, navigation }: Props<'Animal'>) {
  const a = animalById(route.params.id);
  const { state, update } = useStorage();
  const [note, setNote] = useState(state.notes[a.id] ?? '');
  const [saved, setSaved] = useState(false);
  return (
    <Screen title={a.singular} subtitle="Care profile">
      <Hero image={a.image} title={a.focus} tag="Animal care profile" />
      <View style={s.actions}>
        <Card style={s.flex}>
          <Text style={s.badge}>SOCIAL NEEDS</Text>
          <Label>Compatible company</Label>
        </Card>
        <Card style={s.flex}>
          <Text style={s.badge}>OBSERVE DAILY</Text>
          <Label>Appetite · Movement</Label>
        </Card>
      </View>
      <Row
        title="Interactive body map"
        subtitle={a.body}
        onPress={() => navigation.navigate('BodyMap', { id: a.id })}
      />
      <Row
        title="Start daily care"
        subtitle="7 practical checks"
        icon="✓"
        tone={c.pink}
        onPress={() =>
          navigation.navigate('Checklist', { id: a.id, kind: 'care' })
        }
      />
      <Heading>Daily care routine</Heading>
      {careTasks.map(([title, body], i) => (
        <Row
          key={title}
          title={title}
          subtitle="Learn more"
          icon={String(i + 1)}
          onPress={() =>
            navigation.navigate('Article', {
              title,
              subtitle: a.name + ' · Daily care',
              imageId: a.id,
              sections: [
                { title: 'What to do', body },
                {
                  title: 'What to observe',
                  body: 'Compare with this animal’s usual routine. Note when a change started and contact a veterinarian for persistent or severe changes.',
                },
              ],
            })
          }
        />
      ))}
      <Heading>Living environment</Heading>
      <Accordion title="Housing & space">{a.housingTip}</Accordion>
      <Accordion title="Ventilation & weather">
        Maintain fresh air and protection from weather. Inspect for
        condensation, dust and blocked ventilation.
      </Accordion>
      <Accordion title="Hygiene & cleaning">
        <Label muted>
          Remove wet bedding and spoiled feed. Clean drinking equipment and
          provide a dry resting place.
        </Label>
        <Heading>Why it matters</Heading>
        <Label muted>
          Clean surroundings support comfort and help reduce contamination.
        </Label>
        <Heading>Common mistakes</Heading>
        <Label muted>
          Leaving wet bedding, using contaminated tools, or failing to check
          water containers.
        </Label>
      </Accordion>
      <Accordion title="Body care">{`Observe ${a.body.toLowerCase()} for visible changes. Avoid unsafe restraint and ask a trained professional about grooming and handling for ${a.name.toLowerCase()}.`}</Accordion>
      <Heading>Common care mistakes</Heading>
      {['Wet bedding', 'Dirty water'].map(title => (
        <Row
          key={title}
          title={title}
          onPress={() =>
            navigation.navigate('Article', {
              title,
              imageId: a.id,
              sections: [
                {
                  title: 'Prevention',
                  body:
                    title === 'Wet bedding'
                      ? 'Remove damp material, correct leaks and maintain a clean, dry resting area.'
                      : 'Clean containers and check drinking equipment every day.',
                },
              ],
            })
          }
        />
      ))}
      <Heading>Your notes</Heading>
      <Field
        multiline
        value={note}
        onChangeText={v => {
          setNote(v);
          setSaved(false);
        }}
        placeholder="Add observations about your animal"
      />
      <Button
        title={saved ? 'Notes saved' : 'Save notes'}
        onPress={() => {
          update({ notes: { ...state.notes, [a.id]: note } }).then(setSaved);
        }}
      />
    </Screen>
  );
}
export function ArticleScreen({ route }: Props<'Article'>) {
  const p = route.params;
  return (
    <Screen title={p.title} subtitle={p.subtitle}>
      {p.editorialImage && (
        <Hero image={editorialImages[p.editorialImage]} title={p.title} />
      )}
      {!p.editorialImage && p.imageId && (
        <Hero image={animalById(p.imageId).image} title={p.title} />
      )}
      {p.sections.map((part, i) => (
        <Card key={i}>
          <Heading>{part.title}</Heading>
          <Label muted>{part.body}</Label>
        </Card>
      ))}
    </Screen>
  );
}
const points: Record<string, { name: string; x: number; y: number }[]> = {
  cow: [
    { name: 'Eyes', x: 78, y: 26 },
    { name: 'Ears', x: 88, y: 13 },
    { name: 'Coat', x: 40, y: 40 },
    { name: 'Legs', x: 66, y: 83 },
    { name: 'Hooves', x: 25, y: 92 },
    { name: 'Udder', x: 32, y: 69 },
  ],
  pig: [
    { name: 'Eyes', x: 53, y: 38 },
    { name: 'Ears', x: 48, y: 18 },
    { name: 'Skin', x: 46, y: 57 },
    { name: 'Legs', x: 53, y: 81 },
    { name: 'Feet', x: 61, y: 91 },
    { name: 'Tail', x: 36, y: 51 },
  ],
  sheep: [
    { name: 'Eyes', x: 49, y: 10 },
    { name: 'Ears', x: 64, y: 10 },
    { name: 'Wool', x: 53, y: 43 },
    { name: 'Legs', x: 37, y: 76 },
    { name: 'Hooves', x: 32, y: 92 },
  ],
  goat: [
    { name: 'Eyes', x: 32, y: 30 },
    { name: 'Ears', x: 46, y: 20 },
    { name: 'Coat', x: 65, y: 53 },
    { name: 'Legs', x: 39, y: 82 },
    { name: 'Hooves', x: 39, y: 94 },
  ],
  chicken: [
    { name: 'Eyes', x: 52, y: 17 },
    { name: 'Beak', x: 48, y: 22 },
    { name: 'Feathers', x: 61, y: 51 },
    { name: 'Legs', x: 51, y: 80 },
    { name: 'Feet', x: 49, y: 93 },
  ],
  duck: [
    { name: 'Eyes', x: 48, y: 26 },
    { name: 'Bill', x: 36, y: 34 },
    { name: 'Feathers', x: 66, y: 59 },
    { name: 'Feet', x: 62, y: 86 },
  ],
  horse: [
    { name: 'Eyes', x: 27, y: 24 },
    { name: 'Ears', x: 25, y: 13 },
    { name: 'Coat', x: 57, y: 39 },
    { name: 'Legs', x: 41, y: 74 },
    { name: 'Hooves', x: 39, y: 92 },
    { name: 'Mane', x: 34, y: 32 },
  ],
  rabbit: [
    { name: 'Eyes', x: 45, y: 37 },
    { name: 'Ears', x: 54, y: 15 },
    { name: 'Coat', x: 65, y: 58 },
    { name: 'Feet', x: 45, y: 85 },
    { name: 'Mouth', x: 37, y: 42 },
  ],
};
export function BodyMapScreen({ route }: Props<'BodyMap'>) {
  const a = animalById(route.params.id);
  const zones = points[a.id];
  const [selected, setSelected] = useState(zones[0].name);
  return (
    <Screen
      title="Interactive Body Map"
      subtitle={a.name + ' · Tap a marker to explore'}
    >
      <View style={styles.map}>
        <Image source={a.image} style={styles.photo} />
        {zones.map((p, i) => (
          <Pressable
            accessibilityLabel={p.name}
            accessibilityState={{ selected: selected === p.name }}
            onPress={() => setSelected(p.name)}
            key={p.name}
            style={[
              styles.point,
              {
                left: `${p.x}%`,
                top: `${p.y}%`,
                backgroundColor: selected === p.name ? c.pink : c.accent,
              },
            ]}
          >
            <Text style={styles.pointText}>{i + 1}</Text>
          </Pressable>
        ))}
      </View>
      <Chips
        items={zones.map(p => p.name)}
        value={selected}
        onChange={setSelected}
      />
      <Card>
        <Text style={s.badge}>BODY AREA</Text>
        <Heading>{selected}</Heading>
        <Heading>What to observe</Heading>
        <Label muted>
          {selected === 'Eyes'
            ? 'Look for discharge, swelling, unusual closing, or changes from normal appearance.'
            : selected === 'Legs' ||
              selected === 'Hooves' ||
              selected === 'Feet'
            ? 'Observe stance and movement. Look for swelling, visible injuries, or reluctance to bear weight.'
            : `Observe the ${selected.toLowerCase()} for visible injuries, changes in appearance, or unusual sensitivity.`}
        </Label>
        <Heading>Normal appearance</Heading>
        <Label muted>
          Compare with the animal’s usual appearance, movement, and behavior.
        </Label>
        <Heading>Possible warning signs</Heading>
        <Label muted>
          Pain, bleeding, swelling, discharge, or sudden changes need veterinary
          assessment. Inability to stand requires urgent help.
        </Label>
      </Card>
    </Screen>
  );
}
export function ChecklistScreen({ route, navigation }: Props<'Checklist'>) {
  const { kind, id } = route.params;
  const a = animalById(id);
  const tasks = kind === 'care' ? careTasks : preparation;
  const key = kind === 'care' ? 'care:' + a.id : 'preparation';
  const { state, update } = useStorage();
  const checked = state.checks[key] ?? [];
  const [done, setDone] = useState(false);
  const toggle = (i: number) => {
    update({
      checks: {
        ...state.checks,
        [key]: checked.includes(i)
          ? checked.filter(v => v !== i)
          : [...checked, i],
      },
    });
  };
  const title =
    kind === 'care' ? a.name + ' Daily Care' : 'Emergency Preparation';
  return (
    <Screen
      title={done ? 'All items reviewed' : title}
      subtitle={done ? undefined : 'No item is checked until you review it.'}
    >
      {done ? (
        <View style={s.center}>
          <Text style={s.success}>✓</Text>
          <Text style={s.title}>
            {kind === 'care'
              ? 'Care Check Completed'
              : 'Emergency Preparation Check Completed'}
          </Text>
          <Label muted>
            You completed {tasks.length} checks. Review regularly and respond to
            changing conditions.
          </Label>
          <Button
            title="Return to overview"
            onPress={() => navigation.goBack()}
          />
        </View>
      ) : (
        <>
          <Card>
            <Text style={s.badge}>DAILY PROGRESS</Text>
            <Heading>
              {Math.round((checked.length / tasks.length) * 100)}% ·{' '}
              {checked.length} of {tasks.length} complete
            </Heading>
            <Label muted>
              {tasks.length - checked.length} checks remaining
            </Label>
            <Progress value={checked.length / tasks.length} />
          </Card>
          {tasks.map(([name, body], i) => (
            <View key={name}>
              <Pressable
                accessibilityRole="checkbox"
                accessibilityLabel={name}
                accessibilityState={{ checked: checked.includes(i) }}
                style={[
                  s.choice,
                  checked.includes(i) && { borderColor: c.green },
                ]}
                onPress={() => toggle(i)}
              >
                <Text
                  style={[
                    s.choiceDot,
                    { color: checked.includes(i) ? c.green : c.muted },
                  ]}
                >
                  {checked.includes(i) ? '☑' : '□'}
                </Text>
                <View style={s.flex}>
                  <Label>{name}</Label>
                  <Text style={s.small}>{body}</Text>
                </View>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  navigation.navigate('Article', {
                    title: name,
                    sections: [{ title: 'What to check', body }],
                  })
                }
              >
                <Text style={styles.more}>More info ›</Text>
              </Pressable>
            </View>
          ))}
          <View style={s.actions}>
            <Button
              secondary
              title="Restart"
              onPress={() => {
                update({ checks: { ...state.checks, [key]: [] } });
              }}
            />
            <Button
              title="Finish checklist"
              disabled={checked.length !== tasks.length}
              onPress={() => setDone(true)}
            />
          </View>
        </>
      )}
    </Screen>
  );
}
const styles = StyleSheet.create({
  map: {
    width: '100%',
    aspectRatio: 1.5,
    position: 'relative',
    borderRadius: 16,
    overflow: 'hidden',
  },
  photo: { width: '100%', height: '100%' },
  point: {
    position: 'absolute',
    width: 27,
    height: 27,
    borderRadius: 14,
    marginLeft: -13,
    marginTop: -13,
    borderWidth: 2,
    borderColor: '#FFFFFFAA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointText: { color: c.buttonText, fontSize: 11, fontWeight: '700' },
  more: { color: c.accent, fontSize: 12, padding: 8, textAlign: 'right' },
});
