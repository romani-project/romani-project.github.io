import {Flex, Text} from "@chakra-ui/react";
import {ImageViewer} from "../components/ImageViewer.tsx";

export const HomePage = () => {
    return (
        <Flex
            direction={"column"}
          >
            <ImageViewer></ImageViewer>
            <Text maxWidth={1224}>
                Das vor allem von der Volksgruppenförderung des Bundeskanzleramts unterstützte [romani] Projekt widmet sich der Dokumentation der Sprache der größten Minderheit Europas, dem Romani oder Romanes. Es zeichnet sich durch seine Ausrichtung als angewandte Forschung im öffentlichen Interesse aus.
            </Text>
        </Flex>
    );
};