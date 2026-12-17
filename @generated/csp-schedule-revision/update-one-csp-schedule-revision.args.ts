import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRevisionUpdateInput } from './csp-schedule-revision-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@ArgsType()
export class UpdateOneCspScheduleRevisionArgs {

    @Field(() => CspScheduleRevisionUpdateInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateInput)
    data!: CspScheduleRevisionUpdateInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;
}
