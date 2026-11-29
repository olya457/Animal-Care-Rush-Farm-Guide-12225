import React, { useState } from 'react';
import { Text, View } from 'react-native';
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
import { animalById, behaviorCategories } from '../data/catalog';
import signalsData from '../data/signals.json';
import soundsData from '../data/sounds.json';
import detailsData from '../data/signalDetails.json';
import { assessBehavior } from '../utils/assessment';
import { colors as c } from '../theme';
import { AudioRecording } from '../components/AudioRecording';
import type { Props } from '../navigation/types';
type Signal = {
  name: string;
  status: string;
  description: string;
  category?: string;
};
const signals = signalsData as Record<string, Signal[]>;
const sounds = soundsData as Record<string, string[]>;
function category(name: string) {
  if (/call|moo|bleat|squeal/i.test(name)) {
    return 'Sounds & Calls';
  }
  if (/graz|brows|appetite|dabbl|root|scratch.*ground/i.test(name)) {
    return 'Eating Behavior';
  }
  if (/rest|standing|inactivity|activity/i.test(name)) {
    return 'Rest & Sleep';
  }
  if (/group|flock|social|fighting|isolation|biting|pecking/i.test(name)) {
    return 'Social Behavior';
  }
  if (/ear|tail|posture|walk|feather|groom|preen|nose/i.test(name)) {
    return 'Body Language';
  }
  return 'Unusual Actions';
}
const resultText = {
  urgent: [
    'Urgent veterinary care',
    'Contact a veterinarian immediately. Avoid unsafe handling and do not administer medication or attempt treatment without professional instructions.',
  ],
  veterinary: [
    'Contact a veterinarian',
    'The observations may indicate a health or welfare concern. Share the species, changes in appetite and movement, and when the signs started.',
  ],
  attention: [
    'Needs attention',
    'Inspect the environment and monitor for additional symptoms. Seek veterinary advice if the behavior continues or worsens.',
  ],
  observe: [
    'Continue close observation',
    'Monitor normal activity, appetite, movement and behavior. Contact a veterinarian if concerning changes appear.',
  ],
};
export function BehaviorHome({ navigation }: Props<'Home'>) {
  return (
    <Screen
      title="Behavior Decoder"
      subtitle="Understand what animals may communicate."
      back={false}
    >
      <Row
        title="Learn more: articles & videos"
        subtitle="English guides · Saved resources"
        icon="▤"
        onPress={() =>
          navigation.navigate('LearningLibrary', { topic: 'Behavior' })
        }
      />
      <Hero
        image={animalById('horse').image}
        title="Posture tells part of the story"
        tag="Observe in context"
      />
      <Row
        title="Behavior Quick Check"
        subtitle="Answer four observation questions"
        icon="✧"
        tone={c.pink}
        onPress={() => navigation.navigate('QuickCheck', {})}
      />
      <Heading>Choose an animal</Heading>
      <AnimalGrid onSelect={id => navigation.navigate('Behavior', { id })} />
    </Screen>
  );
}
export function BehaviorScreen({ route, navigation }: Props<'Behavior'>) {
  const a = animalById(route.params.id);
  return (
    <Screen
      title={a.singular + ' Behavior'}
      subtitle="Explore signals in context"
    >
      <Hero image={a.image} title="Observe the whole animal" />
      {behaviorCategories.map((cat, i) => (
        <Row
          key={cat}
          title={cat}
          subtitle={
            [
              'Vocal patterns and their context',
              'Posture, ears, tail and movement',
              'Appetite, chewing and drinking',
              'Resting posture and activity patterns',
              'Isolation, play and aggression',
              'Repeated or changed movements',
            ][i]
          }
          onPress={() =>
            navigation.navigate('Signals', { id: a.id, category: cat })
          }
        />
      ))}
      <Row
        title="Sound explorer"
        subtitle="Vocalization reference"
        onPress={() => navigation.navigate('Sounds', { id: a.id })}
      />
      <Row
        title="Compare behavior"
        subtitle="Normal signs and possible warnings"
        onPress={() => navigation.navigate('Compare', { id: a.id })}
      />
      <Button
        title="Start quick check"
        onPress={() => navigation.navigate('QuickCheck', { id: a.id })}
      />
    </Screen>
  );
}
export function SignalsScreen({ route, navigation }: Props<'Signals'>) {
  const a = animalById(route.params.id);
  const [filter, setFilter] = useState(route.params.category);
  const list = (signals[a.name] ?? []).filter(
    v => filter === 'All' || (v.category ?? category(v.name)) === filter,
  );
  return (
    <Screen
      title={filter === 'All' ? 'Behavior signals' : filter}
      subtitle={a.name + ' · Signal library'}
    >
      <Chips
        items={['All', ...behaviorCategories]}
        value={filter}
        onChange={setFilter}
      />
      {list.map(v => (
        <Row
          key={v.name}
          title={v.name}
          subtitle={v.status + ' · ' + v.description}
          onPress={() =>
            navigation.navigate('SignalDetail', { id: a.id, name: v.name })
          }
        />
      ))}
      {!list.length && (
        <Card>
          <Label muted>
            No dedicated entries in this category for {a.name.toLowerCase()}{' '}
            yet. Explore the available species-specific signals.
          </Label>
          <Button title="View all signals" onPress={() => setFilter('All')} />
        </Card>
      )}
    </Screen>
  );
}
export function SignalDetailScreen({ route }: Props<'SignalDetail'>) {
  const a = animalById(route.params.id);
  const signal = signals[a.name].find(v => v.name === route.params.name)!;
  const details = (detailsData as Record<string, Record<string, string>>)[
    signal.name
  ];
  return (
    <Screen title={signal.name} subtitle={a.name + ' · Behavior reference'}>
      <Hero image={a.image} title={signal.name} tag={signal.status} />
      <Accordion title="Possible meaning" open>
        {details?.['Possible Meaning'] ?? signal.description}
      </Accordion>
      {details?.['Common Causes'] && (
        <Accordion title="Common causes">{details['Common Causes']}</Accordion>
      )}
      <Accordion title="What to observe">
        {details?.['What to Observe'] ??
          'Compare frequency, context, appetite, movement, breathing and interactions with this animal’s usual behavior.'}
      </Accordion>
      <Accordion title="Recommended action">
        {details?.['Recommended Action'] ??
          (signal.status === 'Warning'
            ? a.emergency
            : 'Check the surroundings, access to clean water and appropriate food, and social interactions. Contact a veterinarian for persistent changes or signs of pain.')}
      </Accordion>
      <Accordion title="Warning signs">
        {details?.['Warning Signs'] ??
          'Severe weakness, breathing difficulty, inability to stand or rapid deterioration require urgent veterinary contact.'}
      </Accordion>
      <Label muted>Behavior alone cannot establish a diagnosis.</Label>
    </Screen>
  );
}
export function QuickCheckScreen({ route, navigation }: Props<'QuickCheck'>) {
  const [id, setId] = useState(route.params.id);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([-1, -1, -1, -1]);
  const [done, setDone] = useState(false);
  const a = animalById(id);
  const questions = [
    {
      title: 'What behavior do you notice?',
      options: [
        'Eating and moving normally',
        'Staying away from the group',
        'Unable to stand',
        'Showing unusual aggression',
        ...(id === 'horse' ? ['Repeated rolling with distress'] : []),
      ],
    },
    { title: 'Has it changed recently?', options: ['Yes', 'No', 'Not sure'] },
    {
      title: 'What other signs do you notice?',
      options: [
        'Eating and breathing normally',
        id === 'rabbit'
          ? 'Reduced appetite or fewer droppings'
          : 'Reduced appetite or difficulty moving',
        'Difficulty breathing or collapse',
      ],
    },
    {
      title: 'How is the animal responding?',
      options: [
        'Normally responsive',
        'Less responsive than usual',
        'Severely weak or unresponsive',
      ],
    },
  ];
  const result = assessBehavior(a.id, answers);
  return (
    <Screen
      title={done ? 'Observation Result' : 'Behavior Quick Check'}
      subtitle={
        !id
          ? 'Choose the animal you are observing'
          : done
          ? 'Educational guidance, not a diagnosis'
          : a.name + ' · Question ' + (step + 1) + ' of 4'
      }
    >
      {!id ? (
        <AnimalGrid onSelect={setId} />
      ) : done ? (
        <>
          <Card>
            <Text
              style={[
                s.largeIcon,
                { color: result === 'urgent' ? c.red : c.accent },
              ]}
            >
              {result === 'urgent' ? '△' : '◎'}
            </Text>
            <Heading>{resultText[result][0]}</Heading>
            <Label muted>{resultText[result][1]}</Label>
          </Card>
          <Heading>Your observations</Heading>
          {answers.map((v, i) => (
            <Card key={i}>
              <Label muted>{questions[i].options[v]}</Label>
            </Card>
          ))}
          {result !== 'observe' && (
            <Button
              title="Veterinary contact"
              onPress={() => navigation.navigate('Settings')}
            />
          )}
          <Label muted>{a.emergency}</Label>
          <Button
            title="Start over"
            secondary
            onPress={() => {
              setAnswers([-1, -1, -1, -1]);
              setStep(0);
              setDone(false);
            }}
          />
        </>
      ) : (
        <>
          <Progress value={(step + 1) / 4} />
          <View style={s.center}>
            <Text style={s.badge}>OBSERVATION {step + 1}</Text>
            <Heading>{questions[step].title}</Heading>
            <Label muted>Select the closest observation.</Label>
          </View>
          {questions[step].options.map((option, i) => (
            <Choice
              key={option}
              title={option}
              selected={answers[step] === i}
              onPress={() =>
                setAnswers(prev => prev.map((v, j) => (j === step ? i : v)))
              }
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
              title={step === 3 ? 'View guidance' : 'Next question'}
              disabled={answers[step] < 0}
              onPress={() => (step === 3 ? setDone(true) : setStep(step + 1))}
            />
          </View>
          <Label muted>
            If the animal is unable to stand, severely weak or struggling to
            breathe, contact a veterinarian immediately.
          </Label>
        </>
      )}
    </Screen>
  );
}
export function CompareScreen({ route }: Props<'Compare'>) {
  const a = animalById(route.params.id);
  const list = signals[a.name];
  const [normal, setNormal] = useState(
    list.find(v => v.status === 'Normal')?.name ?? list[0].name,
  );
  const [warning, setWarning] = useState(
    list.find(v => v.status === 'Warning' || v.status === 'Needs Attention')
      ?.name ?? list[0].name,
  );
  return (
    <Screen
      title="Compare behavior"
      subtitle={a.name + ' · Read signs in context'}
    >
      <Hero image={a.image} title={a.name} />
      <Heading>Normal behavior</Heading>
      <Chips
        items={list.filter(v => v.status === 'Normal').map(v => v.name)}
        value={normal}
        onChange={setNormal}
      />
      <Card>
        <Label muted>{list.find(v => v.name === normal)?.description}</Label>
      </Card>
      <Heading>Possible warning sign</Heading>
      <Chips
        items={list.filter(v => v.status !== 'Normal').map(v => v.name)}
        value={warning}
        onChange={setWarning}
      />
      <Card>
        <Label muted>{list.find(v => v.name === warning)?.description}</Label>
      </Card>
      <Label muted>
        Photographs identify the species; they do not depict or diagnose the
        selected condition.
      </Label>
    </Screen>
  );
}
export function SoundsScreen({ route, navigation }: Props<'Sounds'>) {
  const a = animalById(route.params.id);
  return (
    <Screen
      title="Animal Sound Explorer"
      subtitle={a.name + ' · Vocalization reference'}
    >
      <Hero image={a.image} title="Listen with context" />
      <Card>
        <Label muted>
          Import real recordings from your device to build your own sound
          library. Sounds should always be interpreted in context.
        </Label>
      </Card>
      {sounds[a.name]?.map(name => (
        <View key={name}>
          <AudioRecording recordingKey={a.id + ':' + name} />
          <Row
            key={name}
            title={name}
            subtitle="Read context and observation guidance"
            onPress={() =>
              navigation.navigate('Article', {
                title: name,
                subtitle: a.name + ' · Sounds & Calls',
                imageId: a.id,
                sections: [
                  {
                    title: 'Common context',
                    body: 'Vocalizations may occur during communication, familiar routines, excitement or disturbance. Interpret them alongside body language and the environment.',
                  },
                  {
                    title: 'What to observe',
                    body: 'Observe posture, movement, appetite and responsiveness. A sound alone cannot establish an emotional or medical condition.',
                  },
                  { title: 'When to seek help', body: a.emergency },
                ],
              })
            }
          />
        </View>
      ))}
    </Screen>
  );
}
