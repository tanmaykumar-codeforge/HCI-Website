import { Injectable } from '@nestjs/common';
import { CreateManageJobDto } from './dto/create-manage_job.dto';
import { UpdateManageJobDto } from './dto/update-manage_job.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ManageJob } from './entities/manage_job.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ManageJobService {
  constructor(
    @InjectRepository(ManageJob)
    private readonly manageJobRepository: Repository<ManageJob>,
  ) {}
  
  create(createManageJobDto: CreateManageJobDto) {
    return this.manageJobRepository.save(createManageJobDto);
  }

  // findAll(status?: string) {
  //   if (status) {
  //     return this.manageJobRepository.find({ where: { status }, order: { id: 'DESC' } });
  //   }
  //   return this.manageJobRepository.find({ order: { id: 'DESC' } });
  // }

  // findOne(id: number) {
  //   return this.manageJobRepository.findOne({ where: { id } });
  // }


    // A job stays active through its last date and turns inactive from the next day (India time).
  // Runs before every read, so the career page and the dashboard never show an expired job as active.
  private async deactivateExpiredJobs() {
    const todayIst = new Date(Date.now() + 330 * 60 * 1000).toISOString().slice(0, 10);

    await this.manageJobRepository
      .createQueryBuilder()
      .update(ManageJob)
      .set({ status: 'inactive' })
      .where('status = :active AND DATE(last_date) < :todayIst', { active: 'active', todayIst })
      .execute();
  }

  async findAll(status?: string) {
    await this.deactivateExpiredJobs();
    if (status) {
      return this.manageJobRepository.find({ where: { status }, order: { id: 'DESC' } });
    }
    return this.manageJobRepository.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number) {
    await this.deactivateExpiredJobs();
    return this.manageJobRepository.findOne({ where: { id } });
  }

  update(id: number, updateManageJobDto: UpdateManageJobDto) {
    return this.manageJobRepository.update(id, updateManageJobDto);
  }

  remove(id: number) {
    return this.manageJobRepository.softDelete(id);
  }
}
