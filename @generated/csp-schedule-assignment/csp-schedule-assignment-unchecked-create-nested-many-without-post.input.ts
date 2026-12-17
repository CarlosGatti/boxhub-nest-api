import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutPostInput } from './csp-schedule-assignment-create-without-post.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutPostInput } from './csp-schedule-assignment-create-or-connect-without-post.input';
import { CspScheduleAssignmentCreateManyPostInputEnvelope } from './csp-schedule-assignment-create-many-post-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';

@InputType()
export class CspScheduleAssignmentUncheckedCreateNestedManyWithoutPostInput {

    @Field(() => [CspScheduleAssignmentCreateWithoutPostInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutPostInput)
    create?: Array<CspScheduleAssignmentCreateWithoutPostInput>;

    @Field(() => [CspScheduleAssignmentCreateOrConnectWithoutPostInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutPostInput)
    connectOrCreate?: Array<CspScheduleAssignmentCreateOrConnectWithoutPostInput>;

    @Field(() => CspScheduleAssignmentCreateManyPostInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateManyPostInputEnvelope)
    createMany?: CspScheduleAssignmentCreateManyPostInputEnvelope;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;
}
