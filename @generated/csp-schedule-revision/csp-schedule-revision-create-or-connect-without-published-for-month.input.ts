import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutPublishedForMonthInput } from './csp-schedule-revision-create-without-published-for-month.input';

@InputType()
export class CspScheduleRevisionCreateOrConnectWithoutPublishedForMonthInput {

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionCreateWithoutPublishedForMonthInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutPublishedForMonthInput)
    create!: CspScheduleRevisionCreateWithoutPublishedForMonthInput;
}
