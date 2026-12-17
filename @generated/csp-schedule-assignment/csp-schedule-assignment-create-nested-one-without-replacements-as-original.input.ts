import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput } from './csp-schedule-assignment-create-without-replacements-as-original.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutReplacementsAsOriginalInput } from './csp-schedule-assignment-create-or-connect-without-replacements-as-original.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';

@InputType()
export class CspScheduleAssignmentCreateNestedOneWithoutReplacementsAsOriginalInput {

    @Field(() => CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput)
    create?: CspScheduleAssignmentCreateWithoutReplacementsAsOriginalInput;

    @Field(() => CspScheduleAssignmentCreateOrConnectWithoutReplacementsAsOriginalInput, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutReplacementsAsOriginalInput)
    connectOrCreate?: CspScheduleAssignmentCreateOrConnectWithoutReplacementsAsOriginalInput;

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;
}
