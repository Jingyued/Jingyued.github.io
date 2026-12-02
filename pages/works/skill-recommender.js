import { Container, Badge, List, ListItem } from '@chakra-ui/react'
import { Title, WorkImage, Meta } from '../../components/work'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => (
  <Layout title="Skill Recommender">
    <Container>
      <Title>Skill Recommender <Badge>2026</Badge></Title>
      <P>
        A framework-free RAG system for searching AI skills: chunking,
        embeddings, hybrid retrieval and validated JSON output, written
        without LangChain so every step is visible and testable.
      </P>
      <P>
        A cross-encoder reranker fine-tuned in PyTorch raised recall@5 from
        0.75 to 0.87. The pipeline is compared with full-context prompting on
        an LLM-as-judge eval set, and it is packaged with Docker and deployed
        on Kubernetes (minikube) and AWS Lambda.
      </P>
      <List ml={4} my={4}>
        <ListItem><Meta>Type</Meta><span>Personal project</span></ListItem>
        <ListItem><Meta>Stack</Meta><span>Python, Claude API, PyTorch, ChromaDB, Docker, Kubernetes, AWS Lambda</span></ListItem>
        <ListItem><Meta>Results</Meta><span>recall@5 0.75 → 0.87 after reranking</span></ListItem>
      </List>
      <WorkImage src="/images/works/skill_01.png" alt="Skill Recommender RAG pipeline" />
    </Container>
  </Layout>
)

export default Work
