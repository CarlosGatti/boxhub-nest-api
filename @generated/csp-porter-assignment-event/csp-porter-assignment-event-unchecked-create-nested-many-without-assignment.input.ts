import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventCreateWithoutAssignmentInput } from './csp-porter-assignment-event-create-without-assignment.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventCreateOrConnectWithoutAssignmentInput } from './csp-porter-assignment-event-create-or-connect-without-assignment.input';
import { CspPorterAssignmentEventCreateManyAssignmentInputEnvelope } from './csp-porter-assignment-event-create-many-assignment-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';

@InputType()
export class CspPorterAssignmentEventUncheckedCreateNestedManyWithoutAssignmentInput {

    @Field(() => [CspPorterAssignmentEventCreateWithoutAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateWithoutAssignmentInput)
    create?: Array<CspPorterAssignmentEventCreateWithoutAssignmentInput>;

    @Field(() => [CspPorterAssignmentEventCreateOrConnectWithoutAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateOrConnectWithoutAssignmentInput)
    connectOrCreate?: Array<CspPorterAssignmentEventCreateOrConnectWithoutAssignmentInput>;

    @Field(() => CspPorterAssignmentEventCreateManyAssignmentInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateManyAssignmentInputEnvelope)
    createMany?: CspPorterAssignmentEventCreateManyAssignmentInputEnvelope;

    @Field(() => [CspPorterAssignmentEventWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>>;
}
