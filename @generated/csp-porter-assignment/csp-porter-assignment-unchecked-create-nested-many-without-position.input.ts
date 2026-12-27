import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutPositionInput } from './csp-porter-assignment-create-without-position.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutPositionInput } from './csp-porter-assignment-create-or-connect-without-position.input';
import { CspPorterAssignmentCreateManyPositionInputEnvelope } from './csp-porter-assignment-create-many-position-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';

@InputType()
export class CspPorterAssignmentUncheckedCreateNestedManyWithoutPositionInput {

    @Field(() => [CspPorterAssignmentCreateWithoutPositionInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutPositionInput)
    create?: Array<CspPorterAssignmentCreateWithoutPositionInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutPositionInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutPositionInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutPositionInput>;

    @Field(() => CspPorterAssignmentCreateManyPositionInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyPositionInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyPositionInputEnvelope;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;
}
