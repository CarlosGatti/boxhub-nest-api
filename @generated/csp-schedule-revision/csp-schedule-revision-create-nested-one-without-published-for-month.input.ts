import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutPublishedForMonthInput } from './csp-schedule-revision-create-without-published-for-month.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutPublishedForMonthInput } from './csp-schedule-revision-create-or-connect-without-published-for-month.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@InputType()
export class CspScheduleRevisionCreateNestedOneWithoutPublishedForMonthInput {

    @Field(() => CspScheduleRevisionCreateWithoutPublishedForMonthInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutPublishedForMonthInput)
    create?: CspScheduleRevisionCreateWithoutPublishedForMonthInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutPublishedForMonthInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutPublishedForMonthInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutPublishedForMonthInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;
}
