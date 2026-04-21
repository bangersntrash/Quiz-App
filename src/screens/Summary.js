import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';

export default function Summary({ route }) {
  const { data, answers } = route.params;

  let score = 0;

  const isCorrect = (q, userAnswer) => {
    if (Array.isArray(q.correct)) {
      return JSON.stringify([...q.correct].sort()) ===
             JSON.stringify([...(userAnswer || [])].sort());
    }
    return q.correct === userAnswer;
  };

  return (
    <ScrollView style={styles.container}>
      {data.map((q, i) => {
        const userAnswer = answers[i];
        const correct = isCorrect(q, userAnswer);
        if (correct) score++;

        return (
          <View key={i} style={styles.block}>
            <Text style={styles.prompt}>{q.prompt}</Text>

            {q.choices.map((choice, idx) => {
              const isSelected = Array.isArray(userAnswer)
                ? userAnswer.includes(idx)
                : userAnswer === idx;

              const isCorrectChoice = Array.isArray(q.correct)
                ? q.correct.includes(idx)
                : q.correct === idx;

              let style = {};

              if (isSelected && isCorrectChoice) {
                style = styles.correct;
              } else if (isSelected && !isCorrectChoice) {
                style = styles.incorrect;
              }

              return (
                <Text key={idx} style={[styles.choice, style]}>
                  {choice}
                </Text>
              );
            })}

            <Text>{correct ? "✅ Correct" : "❌ Incorrect"}</Text>
          </View>
        );
      })}

      <Text testID="total" style={styles.total}>
        Total Score: {score} / {data.length}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'white' },
  block: { marginBottom: 24 },
  prompt: { fontSize: 18, marginBottom: 8 },
  choice: { fontSize: 16 },
  correct: { fontWeight: 'bold' },
  incorrect: { textDecorationLine: 'line-through', color: 'red' },
  total: { fontSize: 20, fontWeight: 'bold', marginTop: 20 },
});