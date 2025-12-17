import { Command, CommandRunner } from 'nest-commander';
import { SeederService } from '../seeder.service';

@Command({
  name: 'seed',
  description: 'Seed the database with initial data',
  options: { isDefault: false },
})
export class SeedCommand extends CommandRunner {
  constructor(private readonly seederService: SeederService) {
    super();
  }

  async run(): Promise<void> {
    console.log('🌱 Starting database seeding...');
    await this.seederService.seed();
    console.log('✅ Database seeding completed!');
  }
}

@Command({
  name: 'seed:force',
  description: 'Force seed database (clear existing data)',
})
export class SeedForceCommand extends CommandRunner {
  constructor(private readonly seederService: SeederService) {
    super();
  }

  async run(): Promise<void> {
    console.log('⚠️  Force seeding - clearing existing data...');
    await this.seederService.seedForce();
    console.log('✅ Force seeding completed!');
  }
}

@Command({
  name: 'seed:dev',
  description: 'Seed development data',
})
export class SeedDevCommand extends CommandRunner {
  constructor(private readonly seederService: SeederService) {
    super();
  }

  async run(): Promise<void> {
    console.log('🔧 Seeding development data...');
    await this.seederService.seedDevelopment();
    console.log('✅ Development seeding completed!');
  }
}
