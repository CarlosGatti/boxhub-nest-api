import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutEndedByInput } from './csp-porter-assignment-create-without-ended-by.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutEndedByInput } from './csp-porter-assignment-create-or-connect-without-ended-by.input';
import { CspPorterAssignmentCreateManyEndedByInputEnvelope } from './csp-porter-assignment-create-many-ended-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';

@InputType()
export class CspPorterAssignmentUncheckedCreateNestedManyWithoutEndedByInput {

    @Field(() => [CspPorterAssignmentCreateWithoutEndedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutEndedByInput)
    create?: Array<CspPorterAssignmentCreateWithoutEndedByInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutEndedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutEndedByInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutEndedByInput>;

    @Field(() => CspPorterAssignmentCreateManyEndedByInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyEndedByInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyEndedByInputEnvelope;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;
}
