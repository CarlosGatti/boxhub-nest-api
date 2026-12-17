import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutCreatedByInput } from './csp-schedule-revision-update-without-created-by.input';

@InputType()
export class CspScheduleRevisionUpdateWithWhereUniqueWithoutCreatedByInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionUpdateWithoutCreatedByInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutCreatedByInput)
    data!: CspScheduleRevisionUpdateWithoutCreatedByInput;
}
