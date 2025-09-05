import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-book-details',
  imports: [CommonModule],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.css'
})
export class BookDetailsComponent {
  book: any;

  books = [
      {
        title: 'Attitude is Everything',
        author: 'Jeff Keller',
        published: 1999,
        description: `Attitude is Everything is a transformative guide that emphasizes the power of a positive attitude in achieving success. Jeff Keller, a motivational speaker, shares practical strategies and real-life stories to help readers shift their mindset and take control of their lives. The book explores how your thoughts shape your reality and how adopting a positive attitude can lead to personal and professional growth. Keller emphasizes the importance of self-belief, visualization, and taking consistent action toward your goals. He also discusses the role of affirmations, goal-setting, and resilience in overcoming challenges. Keller’s message is clear: your attitude determines your altitude, and with the right mindset, you can overcome any obstacle and create the life you desire. The book is filled with actionable advice, inspiring anecdotes, and practical exercises to help readers develop a winning attitude. Whether you’re facing setbacks, struggling with self-doubt, or simply looking to improve your outlook on life, Attitude is Everything provides the tools and motivation you need to succeed. Keller’s engaging writing style and relatable examples make this book a must-read for anyone looking to break free from negativity, build confidence, and achieve their dreams.`,
        imageUrl: 'https://m.media-amazon.com/images/I/61go3pwTLYL.jpg',
        purchaseLink: 'https://www.amazon.com/dp/9351772072'
      },
      {
        title: 'Ugly Love',
        author: 'Colleen Hoover',
        published: 2014,
        description: `Ugly Love is a deeply emotional and heart-wrenching romance novel that explores the complexities of love, pain, and healing. The story follows Tate Collins, a nurse who moves in with her brother and meets Miles Archer, a pilot with a troubled past. As their relationship evolves, Tate discovers that Miles is haunted by a tragic event that has left him emotionally closed off. The novel alternates between Tate’s perspective in the present and Miles’s past, revealing the depth of his pain and the reasons behind his guarded heart. Colleen Hoover masterfully weaves a tale of love that is both beautiful and painful, showing how love can heal but also leave scars. With its raw emotions, intense chemistry, and unexpected twists, Ugly Love is a rollercoaster of emotions that will leave readers reflecting on the complexities of relationships and the power of forgiveness. Hoover’s writing is both poignant and gripping, drawing readers into the lives of her characters and making them feel every moment of joy, heartbreak, and redemption. This novel is a testament to the idea that love, even when it’s messy and imperfect, is worth fighting for.`,
        imageUrl: 'https://images-na.ssl-images-amazon.com/images/I/51kClvLG4wL.jpg',
        purchaseLink: 'https://www.amazon.com/dp/1476753180'
      },
      {
        title: 'Twisted Lies',
        author: 'Ana Huang',
        published: 2022,
        description: `Twisted Lies is a gripping romance novel filled with passion, secrets, and unexpected twists. The story revolves around two characters who are drawn together by an undeniable connection but must navigate through deception and betrayal. As their relationship deepens, they uncover dark secrets that threaten to tear them apart. Ana Huang’s storytelling is both intense and captivating, blending romance with suspense in a way that keeps readers hooked. The novel explores themes of trust, vulnerability, and the consequences of lies, while also delving into the complexities of love and desire. With its well-developed characters, sizzling chemistry, and unpredictable plot, Twisted Lies is a page-turner that will keep readers on the edge of their seats until the very end. Huang’s ability to create tension and emotional depth makes this book a standout in the romance genre. The characters’ journey is both thrilling and heartwarming, as they learn to confront their pasts and embrace the possibility of a future together. Twisted Lies is a must-read for fans of steamy, suspenseful romance.`,
        imageUrl: 'https://m.media-amazon.com/images/I/71jYp3aIf9L.jpg',
        purchaseLink: 'https://www.amazon.com/dp/034943428X'
      },
      {
        title: 'The Silent Patient',
        author: 'Alex Michaelides',
        published: 2019,
        description: `The Silent Patient is a psychological thriller that delves into the mind of Alicia Berenson, a famous painter who stops speaking after a shocking act of violence. The story is narrated by Theo Faber, a psychotherapist who becomes obsessed with uncovering the truth behind Alicia’s silence. As Theo digs deeper into Alicia’s past, he uncovers dark secrets and hidden motives that lead to a jaw-dropping climax. Alex Michaelides masterfully weaves a tale of suspense, trauma, and obsession, keeping readers guessing until the very end. The novel explores themes of mental health, the nature of truth, and the lengths people will go to protect their secrets. With its intricate plot, well-crafted characters, and shocking twists, The Silent Patient is a must-read for fans of psychological thrillers. Michaelides’s background in psychotherapy adds a layer of authenticity to the story, making the psychological aspects of the novel both compelling and chilling. The book’s ending is both unexpected and satisfying, leaving readers with a sense of awe and a desire to revisit the story to uncover the clues they may have missed. The Silent Patient is a masterclass in suspense and storytelling.`,
        imageUrl: 'https://rukminim2.flixcart.com/image/850/1000/xif0q/book/z/q/s/the-silent-patient-original-imah55kyjhzhaxac.jpeg?q=90&crop=false',
        purchaseLink: 'https://www.amazon.com/dp/1250301696'
      },
      {
        title: 'Verity',
        author: 'Colleen Hoover',
        published: 2018,
        description: `Verity is a dark and twisted psychological thriller that blurs the line between truth and fiction. The story follows Lowen Ashleigh, a struggling writer who is hired to complete the unfinished manuscript of Verity Crawford, a famous author who is unable to write after a tragic accident. As Lowen delves into Verity’s notes, she uncovers disturbing secrets that suggest Verity’s life was far from perfect. The novel is filled with suspense, unexpected twists, and shocking revelations that will leave readers questioning everything they thought they knew. Colleen Hoover’s writing is both chilling and captivating, making Verity a gripping read from start to finish. The book explores themes of obsession, betrayal, and the dark side of human nature, leaving readers on the edge of their seats until the very last page. Hoover’s ability to create tension and suspense is on full display in this novel, as she takes readers on a journey through the minds of her characters, revealing their darkest secrets and deepest fears. Verity is a must-read for fans of psychological thrillers and anyone who enjoys a story that keeps them guessing until the very end.`,
        imageUrl: 'https://m.media-amazon.com/images/I/91868k2+gUL.jpg',
         purchaseLink: 'https://www.amazon.com/dp/1538724731'
      },
      {
        title: 'The 48 Laws of Power',
        author: 'Robert Greene',
        published: 1998,
        description: `The 48 Laws of Power is a comprehensive guide to understanding and mastering the dynamics of power. Robert Greene draws on historical examples, from ancient rulers to modern-day leaders, to illustrate 48 essential laws of power. Each law is explained in detail, with practical advice on how to apply it in various situations, from personal relationships to professional settings. The book explores themes of strategy, manipulation, and leadership, offering insights into how power operates in the world. While some of the laws may seem ruthless, Greene emphasizes the importance of understanding power dynamics to protect oneself and achieve success. With its timeless wisdom and practical advice, The 48 Laws of Power is a must-read for anyone looking to navigate the complexities of power and influence. Greene’s writing is both engaging and thought-provoking, making this book a valuable resource for anyone interested in the art of power. Whether you’re a business professional, a student of history, or simply someone looking to understand the world better, this book offers valuable lessons that can be applied to various aspects of life.`,
        imageUrl: 'https://m.media-amazon.com/images/I/61F-bq53kOL.jpg',
        purchaseLink: 'https://www.amazon.com/dp/0140280197'  
      },
      {
        title: 'Rich Dad Poor Dad',
        author: 'Robert Kiyosaki',
        published: 1997,
        description: `Rich Dad Poor Dad is a groundbreaking book that challenges conventional beliefs about money and wealth. Robert Kiyosaki shares the lessons he learned from his two "dads"—his real father (Poor Dad) and his best friend’s father (Rich Dad). The book emphasizes the importance of financial education, investing, and building assets rather than relying on a paycheck. Kiyosaki explains how the rich think differently about money and provides practical advice on how to achieve financial independence. The book covers topics such as the difference between assets and liabilities, the power of passive income, and the mindset needed to build wealth. With its straightforward advice and inspiring message, Rich Dad Poor Dad is a must-read for anyone looking to take control of their financial future and achieve financial freedom. Kiyosaki’s storytelling style makes complex financial concepts easy to understand, and his lessons are applicable to people from all walks of life. Whether you’re just starting your financial journey or looking to refine your strategies, this book offers valuable insights that can help you achieve your financial goals.`,
        imageUrl: 'https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg',
        purchaseLink: 'https://www.amazon.com/dp/1612680194'
      },
      {
        title: 'Atomic Habits',
        author: 'James Clear',
        published: 2018,
        description: `Atomic Habits is a revolutionary book that explores the science of habit formation and how small changes can lead to remarkable results. James Clear explains how habits are formed, the role of identity in personal growth, and the power of the "compound effect." The book provides practical strategies for building good habits, breaking bad ones, and mastering the art of continuous improvement. Clear emphasizes the importance of focusing on systems rather than goals and offers actionable advice on how to create an environment that supports positive habits. With its clear, science-backed insights and practical advice, Atomic Habits is a must-read for anyone looking to improve their productivity, health, or relationships and achieve lasting change. Clear’s writing is both engaging and accessible, making complex concepts easy to understand and apply. Whether you’re looking to build better habits, break free from bad ones, or simply understand the science behind behavior change, this book provides a roadmap for success. Atomic Habits is a game-changer for anyone looking to transform their life through the power of small, consistent actions.`,
        imageUrl: 'https://m.media-amazon.com/images/I/91bYsX41DVL.jpg',
        purchaseLink: 'https://www.amazon.com/dp/0735211299' 
      },
      {
        title: 'The Alchemist',
        author: 'Paulo Coelho',
        published: 1988,
        description: `The Alchemist is a timeless tale of self-discovery, dreams, and destiny. The story follows Santiago, a young shepherd who embarks on a journey to find a hidden treasure near the Egyptian pyramids. Along the way, he meets a series of characters who teach him valuable lessons about life, love, and the pursuit of one’s dreams. Paulo Coelho’s poetic storytelling and profound wisdom make The Alchemist an inspiring read that encourages readers to listen to their hearts and follow their dreams. The novel explores themes of perseverance, faith, and the importance of pursuing one’s Personal Legend. With its universal message and timeless appeal, The Alchemist continues to inspire readers around the world to chase their dreams and find their true purpose. Coelho’s writing is both simple and profound, making this book accessible to readers of all ages and backgrounds. Whether you’re looking for inspiration, guidance, or simply a beautiful story, The Alchemist is a book that will stay with you long after you’ve turned the last page.`,
        imageUrl: 'https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg',
         purchaseLink: "https://www.amazon.com/dp/0062315005"
      },
      {
        title: 'Ikigai: The Japanese Secret to a Long and Happy Life',
        author: 'Héctor García & Francesc Miralles',
        published: 2016,
        description: `Ikigai is a beautiful exploration of the Japanese philosophy of finding one’s reason for being. The book draws on the lives of the world’s longest-living people to uncover the secrets of longevity and happiness. It combines wisdom, science, and practical advice to help readers find purpose, meaning, and joy in their daily lives. The authors explore the concept of Ikigai, which lies at the intersection of what you love, what you are good at, what the world needs, and what you can be paid for. With its insights on mindfulness, passion, and healthy habits, Ikigai is a must-read for anyone looking to live a balanced, fulfilling, and meaningful life. The book is filled with practical tips, inspiring stories, and thought-provoking exercises that encourage readers to reflect on their own lives and find their Ikigai. Whether you’re looking to improve your health, find your passion, or simply live a more meaningful life, this book provides the tools and inspiration you need to get started. Ikigai is a guide to living a life of purpose and joy, and it’s a book that will inspire you to make positive changes in your life.`,
        imageUrl: 'https://m.media-amazon.com/images/I/81l3rZK4lnL.jpg',
      },
  ];

  constructor(private route: ActivatedRoute) {
    const bookTitle = this.route.snapshot.paramMap.get('title');
    this.book = this.books.find(b => b.title === bookTitle);
  }

}
