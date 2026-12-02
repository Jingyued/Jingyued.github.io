import { Container, Badge, List, ListItem } from '@chakra-ui/react'
import { Title, WorkImage, Meta } from '../../components/work'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => (
  <Layout title="Ad Experimentation & Recommendation Agent">
    <Container>
      <Title>Ad Experimentation &amp; Recommendation Agent <Badge>Reli.</Badge></Title>
      <P>
        A causal measurement system that tests placement boosts, ad images and
        prices across 500+ products, using time-series counterfactual
        regression and permutation tests, and flags tactics that hurt
        performance.
      </P>
      <P>
        On top of it, a LangGraph agent pulls context through MCP tools and
        recommends scale, revert or retest for each test, citing the evidence
        behind every call. The statistical model owns the effect sizes; the
        agent turns them into actions. Reviewers can chat with the agent to
        question its reasoning or ask for a rerun before they sign off, and
        every run is traced in LangSmith.
      </P>
      <List ml={4} my={4}>
        <ListItem><Meta>Where</Meta><span>Reli. (e-commerce brand)</span></ListItem>
        <ListItem><Meta>Stack</Meta><span>Python, Snowflake, LangGraph, MCP, LangSmith</span></ListItem>
        <ListItem><Meta>Design</Meta><span>Human-in-the-loop with LangGraph interrupts and checkpoints</span></ListItem>
      </List>
      <WorkImage src="/images/works/experiment_01.png" alt="Recommendation agent flow" />
    </Container>
  </Layout>
)

export default Work
