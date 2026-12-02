import NextLink from 'next/link'
import {
  Link, Container, Heading, Box, Button, List, ListItem, Wrap, WrapItem, Tag,
  useColorModeValue
} from '@chakra-ui/react'
import { ChevronRightIcon, EmailIcon } from '@chakra-ui/icons'
import { IoLogoLinkedin, IoLogoGithub, IoDocumentTextOutline } from 'react-icons/io5'
import Paragraph from '../components/paragraph'
import { BioSection, BioYear } from '../components/bio'
import Layout from '../components/layouts/article'
import Section from '../components/section'

const base = process.env.BASE_PATH || ''

const skills = [
  ['AI & Agents', ['LangGraph', 'LangChain', 'LangSmith', 'MCP', 'RAG', 'Tool calling', 'LLM evals', 'Claude API', 'PyTorch']],
  ['Software', ['Python', 'TypeScript', 'SQL', 'MySQL', 'Snowflake', 'React', 'Flask']],
  ['Cloud & Infra', ['AWS Lambda', 'ECS', 'Step Functions', 'EventBridge', 'CloudWatch', 'IAM', 'S3', 'Kubernetes', 'Docker']]
]

const Home = () => (
  <Layout>
    <Container>
      <Box borderRadius="lg" mb={6} p={3} textAlign="center"
        bg={useColorModeValue('whiteAlpha.500', 'whiteAlpha.200')}
        css={{ backdropFilter: 'blur(10px)' }}>
        Hello, I&apos;m a software engineer building AI agents in Los Angeles!
      </Box>

      <Box display={{ md: 'flex' }}>
        <Box flexGrow={1}>
          <Heading as="h2" variant="page-title">Luna Dai</Heading>
          <p>Software Engineer ( AI Agents / Cloud / Data )</p>
        </Box>
        <Box flexShrink={0} mt={{ base: 4, md: 0 }} ml={{ md: 6 }} textAlign="center">
          <Box borderColor="whiteAlpha.800" borderWidth={2} borderStyle="solid"
            w="100px" h="100px" display="inline-flex" alignItems="center" justifyContent="center"
            borderRadius="full" bg="grassTeal" color="#202023"
            fontFamily="'M PLUS Rounded 1c'" fontWeight="bold" fontSize="34px">
            LD
          </Box>
        </Box>
      </Box>

      <Section delay={0.1}>
        <Heading as="h3" variant="section-title">Work</Heading>
        <Paragraph>
          Luna is a software engineer at Reli., an e-commerce brand, where she
          builds AI agents and automation that run in production. She launched
          a bidding service on AWS that re-bids 170K+ ad campaigns every hour,
          a LangGraph agent that turns ad experiment results into recommended
          actions, and a self-healing on-call system in which a tool-calling
          agent on the Claude API reproduces failures and opens pull requests
          for human approval. She likes building AI products end to end: the
          agent, the evals that prove it works, and the cloud workflow around
          it.
        </Paragraph>
        <Box align="center" my={4}>
          <Button as={NextLink} href="/works" scroll={false}
            rightIcon={<ChevronRightIcon />} colorScheme="teal">
            My portfolio
          </Button>
        </Box>
      </Section>

      <Section delay={0.2}>
        <Heading as="h3" variant="section-title">Bio</Heading>
        <BioSection>
          <BioYear>2020</BioYear>
          Data Engineer Intern at Sina Finance: built a Scrapy pipeline for SEC
          13F filings behind a React holdings portal.
        </BioSection>
        <BioSection>
          <BioYear>2021</BioYear>
          B.S. in Actuarial Science, University of International Business and
          Economics, Beijing (GPA 3.72, top 10%).
        </BioSection>
        <BioSection>
          <BioYear>2023</BioYear>
          Master of Software Engineering, University of California, Irvine (GPA 4.00).
        </BioSection>
        <BioSection>
          <BioYear>2023 to 2024</BioYear>
          Research Software Engineer at the Computational Cognitive Neuroscience
          Lab, UC Irvine: full-stack research platform for 1,000+ participants.
        </BioSection>
        <BioSection>
          <BioYear>2024 to present</BioYear>
          Software Engineer at Reli., building ad automation and AI agents.
        </BioSection>
      </Section>

      <Section delay={0.3}>
        <Heading as="h3" variant="section-title">Skills</Heading>
        {skills.map(([title, items]) => (
          <Box key={title} mb={3}>
            <Box fontWeight="bold" mb={1}>{title}</Box>
            <Wrap spacing={2}>
              {items.map(s => (
                <WrapItem key={s}><Tag colorScheme="teal" variant="subtle">{s}</Tag></WrapItem>
              ))}
            </Wrap>
          </Box>
        ))}
      </Section>

      <Section delay={0.3}>
        <Heading as="h3" variant="section-title">On the web</Heading>
        <List>
          <ListItem>
            <Link href="https://www.linkedin.com/in/jingyue-dai/" target="_blank">
              <Button variant="ghost" colorScheme="teal" leftIcon={<IoLogoLinkedin />}>
                linkedin.com/in/jingyue-dai
              </Button>
            </Link>
          </ListItem>
          <ListItem>
            <Link href="https://github.com/Jingyued" target="_blank">
              <Button variant="ghost" colorScheme="teal" leftIcon={<IoLogoGithub />}>
                @Jingyued
              </Button>
            </Link>
          </ListItem>
          <ListItem>
            <Link href="mailto:lunadaicode@gmail.com">
              <Button variant="ghost" colorScheme="teal" leftIcon={<EmailIcon />}>
                lunadaicode@gmail.com
              </Button>
            </Link>
          </ListItem>
          <ListItem>
            <Link href={`${base}/Luna_Dai_Resume.pdf`} target="_blank">
              <Button variant="ghost" colorScheme="teal" leftIcon={<IoDocumentTextOutline />}>
                Resume (PDF)
              </Button>
            </Link>
          </ListItem>
        </List>
      </Section>
    </Container>
  </Layout>
)

export default Home
