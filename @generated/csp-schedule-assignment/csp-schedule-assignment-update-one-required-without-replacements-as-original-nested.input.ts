import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput } from './csp-schedule-assignment-create-without-replacements-as-original.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutReplacementsAsOriginalInput } from './csp-schedule-assignment-create-or-connect-without-replacements-as-original.input';
import { CspScheduleAssignmentUpsertWithoutReplacementsAsOriginalInput } from './csp-schedule-assignment-upsert-without-replacements-as-original.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { CspScheduleAssignmentUpdateToOneWithWhereWithoutReplacementsAsOriginalInput } from './csp-schedule-assignment-update-to-one-with-where-without-replacements-as-original.input';

@InputType()
export class CspScheduleAssignmentUpdateOneRequiredWithoutReplacementsAsOriginalNestedInput {

    @Field(() => CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput)
    create?: CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput;

    @Field(() => CspScheduleAssignmentCreateOrConnectWithoutReplacementsAsOriginalInput, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutReplacementsAsOriginalInput)
    connectOrCreate?: CspScheduleAssignmentCreateOrConnectWithoutReplacementsAsOriginalInput;

    @Field(() => CspScheduleAssignmentUpsertWithoutReplacementsAsOriginalInput, {nullable:true})
    @Type(() => CspScheduleAssignmentUpsertWithoutReplacementsAsOriginalInput)
    upsert?: CspScheduleAssignmentUpsertWithoutReplacementsAsOriginalInput;

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentUpdateToOneWithWhereWithoutReplacementsAsOriginalInput, {nullable:true})
    @Type(() => CspScheduleAssignmentUpdateToOneWithWhereWithoutReplacementsAsOriginalInput)
    update?: CspScheduleAssignmentUpdateToOneWithWhereWithoutReplacementsAsOriginalInput;
}
