import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutAssignedByInput } from './csp-porter-assignment-create-without-assigned-by.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutAssignedByInput } from './csp-porter-assignment-create-or-connect-without-assigned-by.input';
import { CspPorterAssignmentCreateManyAssignedByInputEnvelope } from './csp-porter-assignment-create-many-assigned-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';

@InputType()
export class CspPorterAssignmentUncheckedCreateNestedManyWithoutAssignedByInput {

    @Field(() => [CspPorterAssignmentCreateWithoutAssignedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutAssignedByInput)
    create?: Array<CspPorterAssignmentCreateWithoutAssignedByInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutAssignedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutAssignedByInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutAssignedByInput>;

    @Field(() => CspPorterAssignmentCreateManyAssignedByInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyAssignedByInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyAssignedByInputEnvelope;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;
}
