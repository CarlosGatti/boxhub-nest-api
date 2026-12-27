import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutEndedByInput } from './csp-porter-assignment-create-without-ended-by.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutEndedByInput } from './csp-porter-assignment-create-or-connect-without-ended-by.input';
import { CspPorterAssignmentUpsertWithWhereUniqueWithoutEndedByInput } from './csp-porter-assignment-upsert-with-where-unique-without-ended-by.input';
import { CspPorterAssignmentCreateManyEndedByInputEnvelope } from './csp-porter-assignment-create-many-ended-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { CspPorterAssignmentUpdateWithWhereUniqueWithoutEndedByInput } from './csp-porter-assignment-update-with-where-unique-without-ended-by.input';
import { CspPorterAssignmentUpdateManyWithWhereWithoutEndedByInput } from './csp-porter-assignment-update-many-with-where-without-ended-by.input';
import { CspPorterAssignmentScalarWhereInput } from './csp-porter-assignment-scalar-where.input';

@InputType()
export class CspPorterAssignmentUncheckedUpdateManyWithoutEndedByNestedInput {

    @Field(() => [CspPorterAssignmentCreateWithoutEndedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutEndedByInput)
    create?: Array<CspPorterAssignmentCreateWithoutEndedByInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutEndedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutEndedByInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutEndedByInput>;

    @Field(() => [CspPorterAssignmentUpsertWithWhereUniqueWithoutEndedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpsertWithWhereUniqueWithoutEndedByInput)
    upsert?: Array<CspPorterAssignmentUpsertWithWhereUniqueWithoutEndedByInput>;

    @Field(() => CspPorterAssignmentCreateManyEndedByInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyEndedByInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyEndedByInputEnvelope;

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

    @Field(() => [CspPorterAssignmentUpdateWithWhereUniqueWithoutEndedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateWithWhereUniqueWithoutEndedByInput)
    update?: Array<CspPorterAssignmentUpdateWithWhereUniqueWithoutEndedByInput>;

    @Field(() => [CspPorterAssignmentUpdateManyWithWhereWithoutEndedByInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateManyWithWhereWithoutEndedByInput)
    updateMany?: Array<CspPorterAssignmentUpdateManyWithWhereWithoutEndedByInput>;

    @Field(() => [CspPorterAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspPorterAssignmentScalarWhereInput)
    deleteMany?: Array<CspPorterAssignmentScalarWhereInput>;
}
