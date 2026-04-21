import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Button } from 'react-native';
import { useRouter } from 'expo-router';
import { questions } from '../../src/data/questions';

export default function Question() {
  const router = useRouter();

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  const question = questions[index];

  const handleSelect = (i: number) => {
    if (question.type === "multiple-answer") {
      setSelected((prev: number[]) =>
        prev?.includes(i)
          ? prev.filter((x) => x !== i)
          : [...(prev || []), i]
      );
    } else {
      setSelected(i);
    }
  };

  const isSelected = (i: number) => {
    if (Array.isArray(selected)) {
      return selected.includes(i);
    }
    return selected === i;
  };

  const handleNext = () => {
    const updated = [...answers, selected];

    if (index + 1 < questions.length) {
      setAnswers(updated);
      setIndex(index + 1);
      setSelected(null);
    } else {
      router.push({
        pathname: "/summary",
        params: {
          data: JSON.stringify(questions),
          answers: JSON.stringify(updated),
        },
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.prompt}>{question.prompt}</Text>

      {question.choices.map((choice: string, i: number) => (
        <Pressable
          key={i}
          testID="choices"
          onPress={() => handleSelect(i)}
          style={[
            styles.choice,
            isSelected(i) && styles.selectedChoice
          ]}
        >
          <Text style={styles.choiceText}>{choice}</Text>
        </Pressable>
      ))}

      <Button
        title="Next"
        testID="next-question"
        onPress={handleNext}
        disabled={
          selected === null ||
          (Array.isArray(selected) && selected.length === 0)
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
    padding: 20,
  },
  prompt: {
    fontSize: 18,
    marginBottom: 16,
  },
  choice: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    marginBottom: 10,
  },
  selectedChoice: {
    backgroundColor: '#d0ebff',
    borderColor: '#339af0',
  },
  choiceText: {
    fontSize: 16,
  },
});