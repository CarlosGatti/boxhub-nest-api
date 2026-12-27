import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutReplacementForInput } from './csp-porter-assignment-create-without-replacement-for.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutReplacementForInput } from './csp-porter-assignment-create-or-connect-without-replacement-for.input';
import { CspPorterAssignmentUpsertWithoutReplacementForInput } from './csp-porter-assignment-upsert-without-replacement-for.input';
import { CspPorterAssignmentWhereInput } from './csp-porter-assignment-where.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { CspPorterAssignmentUpdateToOneWithWhereWithoutReplacementForInput } from './csp-porter-assignment-update-to-one-with-where-without-replacement-for.input';

@InputType()
export class CspPorterAssignmentUpdateOneWithoutReplacementForNestedInput {

    @Field(() => CspPorterAssignmentCreateWithoutReplacementForInput, {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutReplacementForInput)
    create?: CspPorterAssignmentCreateWithoutReplacementForInput;

    @Field(() => CspPorterAssignmentCreateOrConnectWithoutReplacementForInput, {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutReplacementForInput)
    connectOrCreate?: CspPorterAssignmentCreateOrConnectWithoutReplacementForInput;

    @Field(() => CspPorterAssignmentUpsertWithoutReplacementForInput, {nullable:true})
    @Type(() => CspPorterAssignmentUpsertWithoutReplacementForInput)
    upsert?: CspPorterAssignmentUpsertWithoutReplacementForInput;

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereInput)
    disconnect?: CspPorterAssignmentWhereInput;

    @Field(() => CspPorterAssignmentWhereInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereInput)
    delete?: CspPorterAssignmentWhereInput;

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentUpdateToOneWithWhereWithoutReplacementForInput, {nullable:true})
    @Type(() => CspPorterAssignmentUpdateToOneWithWhereWithoutReplacementForInput)
    update?: CspPorterAssignmentUpdateToOneWithWhereWithoutReplacementForInput;
}
