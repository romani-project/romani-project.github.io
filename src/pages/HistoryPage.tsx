import {Box, Text} from '@chakra-ui/react';
import {ContentBlockAccordion} from "../components/ContentBlockAccordion.tsx";

export const HistoryPage = () => {
    return (
        <Box>
            <Text fontSize="60px" paddingLeft="40px"> Romani History </Text>
            <Text fontSize="16px" paddingLeft="40px" maxWidth="900" paddingRight="40px" paddingBottom="60px"
            >
                Da Roma an den Rand der Gesellschaft gedrängt wurden und immer noch werden, ist Wissen über die Geschichte der Roma in der breiten Öffentlichkeit nicht vorhanden. Die nachstehend aufgeführten Factsheets, die in Kooperation mit dem Roma Support Team des Europarats produziert wurden, behandeln die wichtigsten Phasen und Ereignisse der Geschichte der Roma.
            </Text>
            <ContentBlockAccordion
                Title={"ROMA HISTORY BLA"}
                Info={"info text lorem ipsum waht va lsd asdas test stes test te hello world"}
                PdfData={{}} // Empty object signifies no PDFs
            />

            <ContentBlockAccordion
                Title={"ROMA HISTORY BLA 2"}
                Info={"Another info text for the second component"}
                PdfData={{
                    pdf1: { name: "First PDF", link: "http://example.com/first.pdf" },
                    pdf2: { name: "Second PDF", link: "http://example.com/second.pdf" }
                }}
            />

            <ContentBlockAccordion
                Title={"ROMA HISTORY BLA 3"}
                Info={"Another info text for the third component"}
                PdfData={{
                    pdf1: { name: "First PDF", link: "http://example.com/first.pdf" },
                    pdf2: { name: "Second PDF", link: "http://example.com/second.pdf" },
                    pdf3: { name: "Third PDF", link: "http://example.com/third.pdf" }
                }}
            />

            <ContentBlockAccordion
                Title={"ROMA HISTORY BLA 4"}
                Info={"Another info text for the fourth component"}
                PdfData={{
                    pdf1: { name: "First PDF", link: "http://example.com/first.pdf" },
                    pdf2: { name: "Second PDF", link: "http://example.com/second.pdf" },
                    pdf3: { name: "Third PDF", link: "http://example.com/third.pdf" },
                    pdf4: { name: "Fourth PDF", link: "http://example.com/fourth.pdf" }
                }}
            />

        </Box>
    );
};