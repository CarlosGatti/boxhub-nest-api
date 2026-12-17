import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentUpdateWithoutPostInput } from './csp-schedule-assignment-update-without-post.input';

@InputType()
export class CspScheduleAssignmentUpdateWithWhereUniqueWithoutPostInput {

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentUpdateWithoutPostInput, {nullable:false})
    @Type(() => CspScheduleAssignmentUpdateWithoutPostInput)
    data!: CspScheduleAssignmentUpdateWithoutPostInput;
}
