import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutCreatedByInput } from './csp-schedule-revision-create-without-created-by.input';

@InputType()
export class CspScheduleRevisionCreateOrConnectWithoutCreatedByInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionCreateWithoutCreatedByInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutCreatedByInput)
    create!: CspScheduleRevisionCreateWithoutCreatedByInput;
}
