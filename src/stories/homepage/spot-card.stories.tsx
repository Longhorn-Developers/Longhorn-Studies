import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { View } from 'react-native';
import SpotCard from '../../components/homepage/spot-card';

const meta = {
  title: 'HomePage/SpotCard',
  component: SpotCard,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, alignItems: 'flex-start' }}>
        <Story />
      </View>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof SpotCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    imgSrc: "https://www.rambleratx.com/wp-content/uploads/2022/06/Texas-Union.jpeg",
    building: "Jester",
    location: "Sanger Learning",
    rating: "4.4",
    hours: "Open until 2 AM",
    distance: "18 min walk",
    restricted: false,
  },
};