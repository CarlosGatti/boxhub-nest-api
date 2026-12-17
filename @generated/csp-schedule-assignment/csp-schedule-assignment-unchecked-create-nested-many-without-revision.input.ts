import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateWithoutRevisionInput } from './csp-schedule-assignment-create-without-revision.input';
import { Type } from 'class-transformer';
import { CspScheduleAssignmentCreateOrConnectWithoutRevisionInput } from './csp-schedule-assignment-create-or-connect-without-revision.input';
import { CspScheduleAssignmentCreateManyRevisionInputEnvelope } from './csp-schedule-assignment-create-many-revision-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleAssignmentWhereUniqueInput } from './csp-schedule-assignment-where-unique.input';

@InputType()
export class CspScheduleAssignmentUncheckedCreateNestedManyWithoutRevisionInput {

    @Field(() => [CspScheduleAssignmentCreateWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateWithoutRevisionInput)
    create?: Array<CspScheduleAssignmentCreateWithoutRevisionInput>;

    @Field(() => [CspScheduleAssignmentCreateOrConnectWithoutRevisionInput], {nullable:true})
    @Type(() => CspScheduleAssignmentCreateOrConnectWithoutRevisionInput)
    connectOrCreate?: Array<CspScheduleAssignmentCreateOrConnectWithoutRevisionInput>;

    @Field(() => CspScheduleAssignmentCreateManyRevisionInputEnvelope, {nullable:true})
    @Type(() => CspScheduleAssignmentCreateManyRevisionInputEnvelope)
    createMany?: CspScheduleAssignmentCreateManyRevisionInputEnvelope;

    @Field(() => [CspScheduleAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleAssignmentWhereUniqueInput, 'id'>>;
}
