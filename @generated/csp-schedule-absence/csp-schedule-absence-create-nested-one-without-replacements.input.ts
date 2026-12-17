import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceCreateWithoutReplacementsInput } from './csp-schedule-absence-create-without-replacements.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateOrConnectWithoutReplacementsInput } from './csp-schedule-absence-create-or-connect-without-replacements.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';

@InputType()
export class CspScheduleAbsenceCreateNestedOneWithoutReplacementsInput {

    @Field(() => CspScheduleAbsenceCreateWithoutReplacementsInput, {nullable:true})
    @Type(() => CspScheduleAbsenceCreateWithoutReplacementsInput)
    create?: CspScheduleAbsenceCreateWithoutReplacementsInput;

    @Field(() => CspScheduleAbsenceCreateOrConnectWithoutReplacementsInput, {nullable:true})
    @Type(() => CspScheduleAbsenceCreateOrConnectWithoutReplacementsInput)
    connectOrCreate?: CspScheduleAbsenceCreateOrConnectWithoutReplacementsInput;

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;
}
