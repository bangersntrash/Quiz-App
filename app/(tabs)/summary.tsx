import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function Summary() {
  const { data, answers } = useLocalSearchParams();

  const questions = JSON.parse(data as string);
  const userAnswers = JSON.parse(answers as string);

  let score = 0;

  const isCorrect = (q: any, userAnswer: any) => {
    if (Array.isArray(q.correct)) {
      return JSON.stringify([...q.correct].sort()) ===
             JSON.stringify([...(userAnswer || [])].sort());
    }
    return q.correct === userAnswer;
  };

  return (
        <ScrollView style={{ flex: 1, padding: 20, backgroundColor: '#fff' }}>
        {questions.map((q: any, i: number) => {
        const userAnswer = userAnswers[i];
        const correct = isCorrect(q, userAnswer);
        if (correct) score++;

        return (
          <View key={i}>
            <Text>{q.prompt}</Text>

            {q.choices.map((choice: string, idx: number) => {
              const isSelected = Array.isArray(userAnswer)
                ? userAnswer.includes(idx)
                : userAnswer === idx;

              const isCorrectChoice = Array.isArray(q.correct)
                ? q.correct.includes(idx)
                : q.correct === idx;

              let style: any = {};

              if (isSelected && isCorrectChoice) {
                style = { fontWeight: 'bold' };
              } else if (isSelected && !isCorrectChoice) {
                style = { textDecorationLine: 'line-through', color: 'red' };
              }

              return (
                <Text key={idx} style={style}>
                  {choice}
                </Text>
              );
            })}

            <Text>{correct ? "Correct" : "Incorrect"}</Text>
          </View>
        );
      })}

      <Text testID="total">
        Total Score: {score} / {questions.length}
      </Text>
    </ScrollView>
  );
}