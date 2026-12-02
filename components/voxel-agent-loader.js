import { forwardRef } from 'react'
import { Box, Spinner } from '@chakra-ui/react'

export const VoxelSpinner = () => (
  <Spinner size="xl" position="absolute" left="50%" top="50%"
    ml="calc(0px - var(--spinner-size) / 2)" mt="calc(0px - var(--spinner-size))" />
)

export const VoxelContainer = forwardRef(({ children }, ref) => (
  <Box ref={ref} className="voxel-agent" m="auto"
    mt={['-10px', '-40px', '-80px']} mb={['-30px', '-90px', '-130px']}
    w={[280, 480, 620]} h={[280, 480, 620]} position="relative">
    {children}
  </Box>
))

const Loader = () => (
  <VoxelContainer>
    <VoxelSpinner />
  </VoxelContainer>
)

export default Loader
