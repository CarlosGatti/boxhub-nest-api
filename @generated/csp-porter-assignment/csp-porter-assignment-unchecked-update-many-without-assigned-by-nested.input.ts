import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutAssignedByInput } from './csp-porter-assignment-create-without-assigned-by.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutAssignedByInput } from './csp-porter-assignment-create-or-connect-without-assigned-by.input';
import { CspPorterAssignmentUpsertWithWhereUniqueWithoutAssignedByInput } from './csp-porter-assignment-upsert-with-where-unique-without-assigned-by.input';
import { CspPorterAssignmentCreateManyAssignedByInputEnvelope } from './csp-porter-assignment-create-many-assigned-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { CspPorterAssignmentUpdateWithWhereUniqueWithoutAssignedByInput } from './csp-porter-assignment-update-with-where-unique-without-assigned-by.input';
import { CspPorterAssignmentUpdateManyWithWhereWithoutAssignedByInput } from './csp-porter-assignment-update-many-with-where-without-assigned-by.input';
import { CspPorterAssignmentScalarWhereInput } from './csp-porter-assignment-scalar-where.input';

@InputType()
export class CspPorterAssignmentUncheckedUpdateManyWithoutAssignedByNestedInput {

    @Field(() => [CspPorterAssignmentCreateWithoutAssignedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutAssignedByInput)
    create?: Array<CspPorterAssignmentCreateWithoutAssignedByInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutAssignedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutAssignedByInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutAssignedByInput>;

    @Field(() => [CspPorterAssignmentUpsertWithWhereUniqueWithoutAssignedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpsertWithWhereUniqueWithoutAssignedByInput)
    upsert?: Array<CspPorterAssignmentUpsertWithWhereUniqueWithoutAssignedByInput>;

    @Field(() => CspPorterAssignmentCreateManyAssignedByInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyAssignedByInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyAssignedByInputEnvelope;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentUpdateWithWhereUniqueWithoutAssignedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateWithWhereUniqueWithoutAssignedByInput)
    update?: Array<CspPorterAssignmentUpdateWithWhereUniqueWithoutAssignedByInput>;

    @Field(() => [CspPorterAssignmentUpdateManyWithWhereWithoutAssignedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateManyWithWhereWithoutAssignedByInput)
    updateMany?: Array<CspPorterAssignmentUpdateManyWithWhereWithoutAssignedByInput>;

    @Field(() => [CspPorterAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspPorterAssignmentScalarWhereInput)
    deleteMany?: Array<CspPorterAssignmentScalarWhereInput>;
}
