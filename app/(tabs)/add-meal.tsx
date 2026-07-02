import { searchFoods } from '@/services/nutriapi';
import { addMeal } from '@/storage/mealsto';
import { colors, globalStyles } from '@/styles/global';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert, FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';



export default function AddMealScreen() {
  const [query, setQuery] = useState('');
  const [foods, setFoods] = useState<any[]>([]);
  const [selectedFood, setSelectedFood] = useState<any>(null);
  const [serving, setServing] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');

useEffect(() => {
  if (!selectedFood || !serving) return;

  const nutrients = selectedFood.foodNutrients;

  const protein =
    nutrients.find((n: any) => n.nutrientName === "Protein")?.value || 0;

  const carbs =
    nutrients.find(
      (n: any) => n.nutrientName === "Carbohydrate, by difference"
    )?.value || 0;

  const fat =
    nutrients.find(
      (n: any) => n.nutrientName === "Total lipid (fat)"
    )?.value || 0;

  const calories =
    nutrients.find((n: any) => n.nutrientName === "Energy")?.value || 0;

  const baseServing = selectedFood.servingSize || 100;

  const multiplier = Number(serving) / baseServing;

  setCalories((calories * multiplier).toFixed(1));
  setProtein((protein * multiplier).toFixed(1));
  setCarbs((carbs * multiplier).toFixed(1));
  setFat((fat * multiplier).toFixed(1));

}, [selectedFood, serving]);
  
  const handleSearch = async (text: string) => {
    setQuery(text);

    if (text.length < 2) {
      setFoods([]);
      return;
    }

    const results = await searchFoods(text);
    setFoods(results);
  };
  const handleAddMeal = async () => {
    if (!selectedFood) {
      Alert.alert('Error', 'Please select a food.');
      return;
    }

    if (!calories) {
      Alert.alert('Error', 'Calories have not been calculated yet.');
      return;
    }

    await addMeal({
      name: selectedFood.description,
      calories: Number(calories),
      protein: Number(protein),
      carbs: Number(carbs),
      fat: Number(fat),
    });

    // Reset all fields
    setQuery('');
    setFoods([]);
    setSelectedFood(null);

    setCalories('');
    setProtein('');
    setCarbs('');
    setFat('');

    Alert.alert('Success', 'Meal added successfully!');

    router.push('/');
  };

  return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

            <ScrollView style={globalStyles.container}>
              <Text style={globalStyles.title}>Add Meal</Text>
      
              <View>
                <TextInput
                  style={styles.input}
                  placeholder="Search Food"
                  value={query}
                  onChangeText={handleSearch}
                />
                <FlatList
                  data={foods}
                  keyExtractor={(item) => item.fdcId.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedFood(item);
                        setQuery(item.description);
                        setFoods([]);

                        const nutrients = item.foodNutrients;

                        const protein =
                          nutrients.find((n: any) => n.nutrientName === "Protein")?.value || 0;

                        const carbs =
                          nutrients.find(
                            (n: any) => n.nutrientName === "Carbohydrate, by difference"
                          )?.value || 0;

                        const fat =
                          nutrients.find(
                            (n: any) => n.nutrientName === "Total lipid (fat)"
                          )?.value || 0;

                        const calories =
                          nutrients.find((n: any) => n.nutrientName === "Energy")?.value || 0;

                        console.log({
                          calories,
                          protein,
                          carbs,
                          fat,
                        });
                      }}
                      
                      style={{
                        backgroundColor: "#333",
                        padding: 12,
                        borderBottomWidth: 1,
                        borderBottomColor: "#555",
                      }}
                    >
                      <Text style={{ color: "white" }}>
                        {item.description}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Serving (grams)"
                placeholderTextColor={colors.textSecondary}
                keyboardType="numeric"
                value={serving}
                onChangeText={setServing}
              />

              <Text style={styles.label}>Calories</Text>
              <TextInput
                style={styles.input}
                editable={false}
                value={calories}
              />

              <Text style={styles.label}>Protein (g)</Text>
              <TextInput
                style={styles.input}
                editable={false}
                value={protein}
              />

              <Text style={styles.label}>Carbohydrates (g)</Text>
              <TextInput
                style={styles.input}
                editable={false}
                value={carbs}
              />

              <Text style={styles.label}>Fat (g)</Text>
              <TextInput
                style={styles.input}
                editable={false}
                value={fat}
              />

              <TouchableOpacity style={styles.button} onPress={handleAddMeal}>
                <Text style={styles.buttonText}>Add Meal</Text>
              </TouchableOpacity>
            </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surface,
    color: colors.text,
    padding: 16,
    borderRadius: 10,
    fontSize: 16,
    marginTop: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  rowInput: {
    flex: 1,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 24,
    marginBottom:24,
  },
  buttonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: 'bold',
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 6,
  },
});