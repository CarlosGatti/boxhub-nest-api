import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutCreatedByInput } from './csp-schedule-revision-update-without-created-by.input';
import { CspScheduleRevisionCreateWithoutCreatedByInput } from './csp-schedule-revision-create-without-created-by.input';

@InputType()
export class CspScheduleRevisionUpsertWithWhereUniqueWithoutCreatedByInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionUpdateWithoutCreatedByInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutCreatedByInput)
    update!: CspScheduleRevisionUpdateWithoutCreatedByInput;

    @Field(() => CspScheduleRevisionCreateWithoutCreatedByInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutCreatedByInput)
    create!: CspScheduleRevisionCreateWithoutCreatedByInput;
}
