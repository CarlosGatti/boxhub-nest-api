import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateInput } from './csp-schedule-revision-create.input';
import { CspScheduleRevisionUpdateInput } from './csp-schedule-revision-update.input';

@ArgsType()
export class UpsertOneCspScheduleRevisionArgs {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionCreateInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateInput)
    create!: CspScheduleRevisionCreateInput;

    @Field(() => CspScheduleRevisionUpdateInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateInput)
    update!: CspScheduleRevisionUpdateInput;
}
