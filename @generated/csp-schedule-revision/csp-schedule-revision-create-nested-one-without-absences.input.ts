import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutAbsencesInput } from './csp-schedule-revision-create-without-absences.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutAbsencesInput } from './csp-schedule-revision-create-or-connect-without-absences.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';

@InputType()
export class CspScheduleRevisionCreateNestedOneWithoutAbsencesInput {

    @Field(() => CspScheduleRevisionCreateWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutAbsencesInput)
    create?: CspScheduleRevisionCreateWithoutAbsencesInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutAbsencesInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutAbsencesInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;
}
