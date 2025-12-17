import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { SeederService } from '../src/seeders/seeder.service';

async function bootstrap() {
  console.log('🌱 Starting seeder script...');

  const app = await NestFactory.createApplicationContext(AppModule);
  const seederService = app.get(SeederService);

  try {
    // Check if force seeding is requested
    const force = process.argv.includes('--force');

    if (force) {
      console.log('⚠️  Running force seed...');
      await seederService.seedForce();
    } else {
      await seederService.seed();
    }

    console.log('✅ Seeding completed!');
    await app.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    await app.close();
    process.exit(1);
  }
}

bootstrap();
