import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceCreateWithoutReplacementsInput } from './csp-schedule-absence-create-without-replacements.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceCreateOrConnectWithoutReplacementsInput } from './csp-schedule-absence-create-or-connect-without-replacements.input';
import { CspScheduleAbsenceUpsertWithoutReplacementsInput } from './csp-schedule-absence-upsert-without-replacements.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAbsenceWhereUniqueInput } from './csp-schedule-absence-where-unique.input';
import { CspScheduleAbsenceUpdateToOneWithWhereWithoutReplacementsInput } from './csp-schedule-absence-update-to-one-with-where-without-replacements.input';

@InputType()
export class CspScheduleAbsenceUpdateOneRequiredWithoutReplacementsNestedInput {

    @Field(() => CspScheduleAbsenceCreateWithoutReplacementsInput, {nullable:true})
    @Type(() => CspScheduleAbsenceCreateWithoutReplacementsInput)
    create?: CspScheduleAbsenceCreateWithoutReplacementsInput;

    @Field(() => CspScheduleAbsenceCreateOrConnectWithoutReplacementsInput, {nullable:true})
    @Type(() => CspScheduleAbsenceCreateOrConnectWithoutReplacementsInput)
    connectOrCreate?: CspScheduleAbsenceCreateOrConnectWithoutReplacementsInput;

    @Field(() => CspScheduleAbsenceUpsertWithoutReplacementsInput, {nullable:true})
    @Type(() => CspScheduleAbsenceUpsertWithoutReplacementsInput)
    upsert?: CspScheduleAbsenceUpsertWithoutReplacementsInput;

    @Field(() => CspScheduleAbsenceWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleAbsenceWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleAbsenceWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAbsenceUpdateToOneWithWhereWithoutReplacementsInput, {nullable:true})
    @Type(() => CspScheduleAbsenceUpdateToOneWithWhereWithoutReplacementsInput)
    update?: CspScheduleAbsenceUpdateToOneWithWhereWithoutReplacementsInput;
}
