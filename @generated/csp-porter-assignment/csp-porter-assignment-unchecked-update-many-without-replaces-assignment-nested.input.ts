import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutReplacesAssignmentInput } from './csp-porter-assignment-create-without-replaces-assignment.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutReplacesAssignmentInput } from './csp-porter-assignment-create-or-connect-without-replaces-assignment.input';
import { CspPorterAssignmentUpsertWithWhereUniqueWithoutReplacesAssignmentInput } from './csp-porter-assignment-upsert-with-where-unique-without-replaces-assignment.input';
import { CspPorterAssignmentCreateManyReplacesAssignmentInputEnvelope } from './csp-porter-assignment-create-many-replaces-assignment-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { CspPorterAssignmentUpdateWithWhereUniqueWithoutReplacesAssignmentInput } from './csp-porter-assignment-update-with-where-unique-without-replaces-assignment.input';
import { CspPorterAssignmentUpdateManyWithWhereWithoutReplacesAssignmentInput } from './csp-porter-assignment-update-many-with-where-without-replaces-assignment.input';
import { CspPorterAssignmentScalarWhereInput } from './csp-porter-assignment-scalar-where.input';

@InputType()
export class CspPorterAssignmentUncheckedUpdateManyWithoutReplacesAssignmentNestedInput {

    @Field(() => [CspPorterAssignmentCreateWithoutReplacesAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutReplacesAssignmentInput)
    create?: Array<CspPorterAssignmentCreateWithoutReplacesAssignmentInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutReplacesAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutReplacesAssignmentInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutReplacesAssignmentInput>;

    @Field(() => [CspPorterAssignmentUpsertWithWhereUniqueWithoutReplacesAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpsertWithWhereUniqueWithoutReplacesAssignmentInput)
    upsert?: Array<CspPorterAssignmentUpsertWithWhereUniqueWithoutReplacesAssignmentInput>;

    @Field(() => CspPorterAssignmentCreateManyReplacesAssignmentInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyReplacesAssignmentInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyReplacesAssignmentInputEnvelope;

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

    @Field(() => [CspPorterAssignmentUpdateWithWhereUniqueWithoutReplacesAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateWithWhereUniqueWithoutReplacesAssignmentInput)
    update?: Array<CspPorterAssignmentUpdateWithWhereUniqueWithoutReplacesAssignmentInput>;

    @Field(() => [CspPorterAssignmentUpdateManyWithWhereWithoutReplacesAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateManyWithWhereWithoutReplacesAssignmentInput)
    updateMany?: Array<CspPorterAssignmentUpdateManyWithWhereWithoutReplacesAssignmentInput>;

    @Field(() => [CspPorterAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspPorterAssignmentScalarWhereInput)
    deleteMany?: Array<CspPorterAssignmentScalarWhereInput>;
}
