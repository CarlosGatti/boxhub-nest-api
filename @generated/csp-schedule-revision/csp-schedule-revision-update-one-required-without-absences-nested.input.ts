import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateWithoutAbsencesInput } from './csp-schedule-revision-create-without-absences.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateOrConnectWithoutAbsencesInput } from './csp-schedule-revision-create-or-connect-without-absences.input';
import { CspScheduleRevisionUpsertWithoutAbsencesInput } from './csp-schedule-revision-upsert-without-absences.input';
import { Prisma } from '@prisma/client';
import { CspScheduleRevisionWhereUniqueInput } from './csp-schedule-revision-where-unique.input';
import { CspScheduleRevisionUpdateToOneWithWhereWithoutAbsencesInput } from './csp-schedule-revision-update-to-one-with-where-without-absences.input';

@InputType()
export class CspScheduleRevisionUpdateOneRequiredWithoutAbsencesNestedInput {

    @Field(() => CspScheduleRevisionCreateWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateWithoutAbsencesInput)
    create?: CspScheduleRevisionCreateWithoutAbsencesInput;

    @Field(() => CspScheduleRevisionCreateOrConnectWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleRevisionCreateOrConnectWithoutAbsencesInput)
    connectOrCreate?: CspScheduleRevisionCreateOrConnectWithoutAbsencesInput;

    @Field(() => CspScheduleRevisionUpsertWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpsertWithoutAbsencesInput)
    upsert?: CspScheduleRevisionUpsertWithoutAbsencesInput;

    @Field(() => CspScheduleRevisionWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleRevisionWhereUniqueInput, 'id' | 'scheduleMonthId_version'>;

    @Field(() => CspScheduleRevisionUpdateToOneWithWhereWithoutAbsencesInput, {nullable:true})
    @Type(() => CspScheduleRevisionUpdateToOneWithWhereWithoutAbsencesInput)
    update?: CspScheduleRevisionUpdateToOneWithWhereWithoutAbsencesInput;
}
