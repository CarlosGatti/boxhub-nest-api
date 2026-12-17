import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateWithoutPostInput } from './csp-schedule-assignment-create-without-post.input';

@InputType()
export class CspScheduleAssignmentCreateOrConnectWithoutPostInput {

    @Field(() => CspScheduleAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleAssignmentCreateWithoutPostInput, {nullable:false})
    @Type(() => CspScheduleAssignmentCreateWithoutPostInput)
    create!: CspScheduleAssignmentCreateWithoutPostInput;
}
