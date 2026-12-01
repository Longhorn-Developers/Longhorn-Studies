import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { View } from 'react-native';
import SearchBar from '../../components/homepage/search-bar';

const meta = {
  title: 'HomePage/SearchBar',
  component: SearchBar,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, alignItems: 'flex-start' }}>
        <Story />
      </View>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof SearchBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    
  },
};