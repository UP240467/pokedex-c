import { router } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

interface PokemonCardProps {
  name: string;
  url: string;
}

export default function PokemonCard(props: PokemonCardProps) {
  const id = props.url.split("/").filter(Boolean).at(-1);
  console.log(id);

  const pokemonImageURL = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <Pressable
      onPress={() => router.push("/new-screen")}
      style={({ pressed }) => [
        styles.pressableStyle,
        pressed && {
          opacity: 0.5,
        },
      ]}
    >
      <View>
        <Image
          source={{ uri: pokemonImageURL }}
          style={{ width: 100, height: 100 }}
        />
        <Text>{props.name}</Text>
        <Text>{props.url}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressableStyle: {
    borderWidth: 1,
    alignItems: "center",
    backgroundColor: "rgb(13, 105, 70)",
  },
});
