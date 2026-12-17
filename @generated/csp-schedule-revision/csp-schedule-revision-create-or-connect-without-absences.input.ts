import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutAbsencesInput } from './csp-schedule-revision-create-without-absences.input';

@InputType()
export class CspScheduleRevisionCreateOrConnectWithoutAbsencesInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionCreateWithoutAbsencesInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutAbsencesInput)
    create!: CspScheduleRevisionCreateWithoutAbsencesInput;
}
