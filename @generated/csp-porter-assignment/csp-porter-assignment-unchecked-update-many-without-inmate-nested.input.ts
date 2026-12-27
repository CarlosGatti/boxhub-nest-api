import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutInmateInput } from './csp-porter-assignment-create-without-inmate.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutInmateInput } from './csp-porter-assignment-create-or-connect-without-inmate.input';
import { CspPorterAssignmentUpsertWithWhereUniqueWithoutInmateInput } from './csp-porter-assignment-upsert-with-where-unique-without-inmate.input';
import { CspPorterAssignmentCreateManyInmateInputEnvelope } from './csp-porter-assignment-create-many-inmate-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { CspPorterAssignmentUpdateWithWhereUniqueWithoutInmateInput } from './csp-porter-assignment-update-with-where-unique-without-inmate.input';
import { CspPorterAssignmentUpdateManyWithWhereWithoutInmateInput } from './csp-porter-assignment-update-many-with-where-without-inmate.input';
import { CspPorterAssignmentScalarWhereInput } from './csp-porter-assignment-scalar-where.input';

@InputType()
export class CspPorterAssignmentUncheckedUpdateManyWithoutInmateNestedInput {

    @Field(() => [CspPorterAssignmentCreateWithoutInmateInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutInmateInput)
    create?: Array<CspPorterAssignmentCreateWithoutInmateInput>;

    @Field(() => [CspPorterAssignmentCreateOrConnectWithoutInmateInput], {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutInmateInput)
    connectOrCreate?: Array<CspPorterAssignmentCreateOrConnectWithoutInmateInput>;

    @Field(() => [CspPorterAssignmentUpsertWithWhereUniqueWithoutInmateInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpsertWithWhereUniqueWithoutInmateInput)
    upsert?: Array<CspPorterAssignmentUpsertWithWhereUniqueWithoutInmateInput>;

    @Field(() => CspPorterAssignmentCreateManyInmateInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentCreateManyInmateInputEnvelope)
    createMany?: CspPorterAssignmentCreateManyInmateInputEnvelope;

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

    @Field(() => [CspPorterAssignmentUpdateWithWhereUniqueWithoutInmateInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateWithWhereUniqueWithoutInmateInput)
    update?: Array<CspPorterAssignmentUpdateWithWhereUniqueWithoutInmateInput>;

    @Field(() => [CspPorterAssignmentUpdateManyWithWhereWithoutInmateInput], {nullable:true})
    @Type(() => CspPorterAssignmentUpdateManyWithWhereWithoutInmateInput)
    updateMany?: Array<CspPorterAssignmentUpdateManyWithWhereWithoutInmateInput>;

    @Field(() => [CspPorterAssignmentScalarWhereInput], {nullable:true})
    @Type(() => CspPorterAssignmentScalarWhereInput)
    deleteMany?: Array<CspPorterAssignmentScalarWhereInput>;
}
