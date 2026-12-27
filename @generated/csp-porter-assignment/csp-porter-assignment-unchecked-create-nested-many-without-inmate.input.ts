import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutInmateInput } from './csp-porter-assignment-create-without-inmate.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutInmateInput } from './csp-porter-assignment-create-or-connect-without-inmate.input';
import { CspPorterAssignmentCreateManyInmateInputEnvelope } from './csp-porter-assignment-create-many-inmate-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';

@InputType()
export class CspPorterAssignmentUncheckedCreateNestedManyWithoutInmateInput {

    @Field(() => [CspPorterAssignmentCreateWithoutInmateInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutInmateInput)
    create?: Array<CspPorterAssignmentCreateWithoutInmateInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutInmateInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutInmateInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutInmateInput>;

    @Field(() => CspPorterAssignmentCreateManyInmateInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyInmateInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyInmateInputEnvelope;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;
}
