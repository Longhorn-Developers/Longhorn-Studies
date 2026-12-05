import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { View } from 'react-native';
import FloatingNav from '../../components/homepage/floating-nav';

const meta = {
  title: 'HomePage/FloatingNav',
  component: FloatingNav,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, alignItems: 'flex-start' }}>
        <Story />
      </View>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof FloatingNav>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    
  },
};