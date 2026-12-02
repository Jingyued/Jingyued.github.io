import { Container, Heading, SimpleGrid } from '@chakra-ui/react'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import { WorkGridItem } from '../components/grid-item'
import thumbExperiment from '../public/images/works/experiment_eyecatch.png'
import thumbOncall from '../public/images/works/oncall_eyecatch.png'
import thumbSkill from '../public/images/works/skill_eyecatch.png'

const Works = () => (
  <Layout title="Works">
    <Container>
      <Heading as="h3" fontSize={20} mb={4}>Works</Heading>
      <SimpleGrid columns={[1, 1, 2]} gap={6}>
        <Section>
          <WorkGridItem id="self-healing" title="Ad Automation & Self-Healing Agent" thumbnail={thumbOncall}>
            A bidding service that re-bids 170K+ campaigns hourly, plus an
            on-call agent that fixes failures and opens PRs
          </WorkGridItem>
        </Section>
        <Section>
          <WorkGridItem id="recommendation-agent" title="Ad Experimentation & Recommendation Agent" thumbnail={thumbExperiment}>
            Causal tests across 500+ products and a LangGraph agent that
            recommends scale, revert or retest
          </WorkGridItem>
        </Section>
        <Section delay={0.1}>
          <WorkGridItem id="skill-recommender" title="Skill Recommender" thumbnail={thumbSkill}>
            Framework-free RAG with a fine-tuned reranker, deployed on
            Kubernetes and AWS Lambda
          </WorkGridItem>
        </Section>
      </SimpleGrid>
    </Container>
  </Layout>
)

export default Works
