import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutReplacesAssignmentInput } from './csp-porter-assignment-create-without-replaces-assignment.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutReplacesAssignmentInput } from './csp-porter-assignment-create-or-connect-without-replaces-assignment.input';
import { CspPorterAssignmentCreateManyReplacesAssignmentInputEnvelope } from './csp-porter-assignment-create-many-replaces-assignment-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';

@InputType()
export class CspPorterAssignmentUncheckedCreateNestedManyWithoutReplacesAssignmentInput {

    @Field(() => [CspPorterAssignmentCreateWithoutReplacesAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutReplacesAssignmentInput)
    create?: Array<CspPorterAssignmentCreateWithoutReplacesAssignmentInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutReplacesAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutReplacesAssignmentInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutReplacesAssignmentInput>;

    @Field(() => CspPorterAssignmentCreateManyReplacesAssignmentInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyReplacesAssignmentInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyReplacesAssignmentInputEnvelope;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;
}
