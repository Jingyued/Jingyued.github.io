import { Container, Badge, List, ListItem } from '@chakra-ui/react'
import { Title, WorkImage, Meta } from '../../components/work'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const Work = () => (
  <Layout title="Ad Automation & Self-Healing Agent">
    <Container>
      <Title>Ad Automation &amp; Self-Healing Agent <Badge>Reli.</Badge></Title>
      <P>
        A bidding service on AWS ECS that re-bids 170K+ ad campaigns every
        hour from live performance data: bid boosts, version-transition bids,
        price A/B tests and campaign rebuilds, keeping ACoS below 30%.
      </P>
      <P>
        Around it sits a system-wide on-call layer. EventBridge routes
        deduplicated CloudWatch alarms into a Step Functions workflow that
        classifies each failure with Claude and runs runbook steps for known
        types. Unknown failures go to a tool-calling agent on the Claude API
        that reproduces the failure, tests a patch and opens a pull request.
        A person approves every fix. So far the agent has fixed 2 major
        issues.
      </P>
      <List ml={4} my={4}>
        <ListItem><Meta>Where</Meta><span>Reli. (e-commerce brand)</span></ListItem>
        <ListItem><Meta>Stack</Meta><span>Python, AWS ECS, EventBridge, Step Functions, CloudWatch, Claude API</span></ListItem>
        <ListItem><Meta>Results</Meta><span>170K+ campaigns re-bid hourly, ACoS below 30%, 2 major issues auto-fixed</span></ListItem>
      </List>
      <WorkImage src="/images/works/oncall_01.png" alt="Self-healing on-call architecture" />
    </Container>
  </Layout>
)

export default Work
