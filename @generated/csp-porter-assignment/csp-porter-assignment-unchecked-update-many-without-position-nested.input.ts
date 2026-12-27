import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutPositionInput } from './csp-porter-assignment-create-without-position.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutPositionInput } from './csp-porter-assignment-create-or-connect-without-position.input';
import { CspPorterAssignmentUpsertWithWhereUniqueWithoutPositionInput } from './csp-porter-assignment-upsert-with-where-unique-without-position.input';
import { CspPorterAssignmentCreateManyPositionInputEnvelope } from './csp-porter-assignment-create-many-position-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { CspPorterAssignmentUpdateWithWhereUniqueWithoutPositionInput } from './csp-porter-assignment-update-with-where-unique-without-position.input';
import { CspPorterAssignmentUpdateManyWithWhereWithoutPositionInput } from './csp-porter-assignment-update-many-with-where-without-position.input';
import { CspPorterAssignmentScalarWhereInput } from './csp-porter-assignment-scalar-where.input';

@InputType()
export class CspPorterAssignmentUncheckedUpdateManyWithoutPositionNestedInput {

    @Field(() => [CspPorterAssignmentCreateWithoutPositionInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutPositionInput)
    create?: Array<CspPorterAssignmentCreateWithoutPositionInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutPositionInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutPositionInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutPositionInput>;

    @Field(() => [CspPorterAssignmentUpsertWithWhereUniqueWithoutPositionInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpsertWithWhereUniqueWithoutPositionInput)
    upsert?: Array<CspPorterAssignmentUpsertWithWhereUniqueWithoutPositionInput>;

    @Field(() => CspPorterAssignmentCreateManyPositionInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyPositionInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyPositionInputEnvelope;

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

    @Field(() => [CspPorterAssignmentUpdateWithWhereUniqueWithoutPositionInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateWithWhereUniqueWithoutPositionInput)
    update?: Array<CspPorterAssignmentUpdateWithWhereUniqueWithoutPositionInput>;

    @Field(() => [CspPorterAssignmentUpdateManyWithWhereWithoutPositionInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateManyWithWhereWithoutPositionInput)
    updateMany?: Array<CspPorterAssignmentUpdateManyWithWhereWithoutPositionInput>;

    @Field(() => [CspPorterAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspPorterAssignmentScalarWhereInput)
    deleteMany?: Array<CspPorterAssignmentScalarWhereInput>;
}
