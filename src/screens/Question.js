import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, ButtonGroup } from 'react-native';

export default function Question({ route, navigation }) {
  const { data, index, answers } = route.params;
  const question = data[index];

  const [selected, setSelected] = useState(
    question.type === "multiple-answer" ? [] : null
  );

  const handleSelect = (i) => {
    if (question.type === "multiple-answer") {
      setSelected((prev) =>
        prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
      );
    } else {
      setSelected(i);
    }
  };

  const handleNext = () => {
    const updatedAnswers = [...answers, selected];

    if (index + 1 < data.length) {
      navigation.replace("Question", {
        data,
        index: index + 1,
        answers: updatedAnswers,
      });
    } else {
      navigation.replace("Summary", {
        data,
        answers: updatedAnswers,
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.prompt}>{question.prompt}</Text>

      <ButtonGroup
        testID="choices"
        buttons={question.choices}
        vertical
        onPress={handleSelect}
        selectedIndex={
          question.type === "multiple-answer" ? null : selected
        }
        selectedIndexes={
          question.type === "multiple-answer" ? selected : undefined
        }
      />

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
  container: { flex: 1, padding: 16 },
  prompt: { fontSize: 18, marginBottom: 16 },
});