import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionCreateWithoutAssignmentsInput } from './csp-porter-position-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspPorterPositionCreateOrConnectWithoutAssignmentsInput } from './csp-porter-position-create-or-connect-without-assignments.input';
import { CspPorterPositionUpsertWithoutAssignmentsInput } from './csp-porter-position-upsert-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';
import { CspPorterPositionUpdateToOneWithWhereWithoutAssignmentsInput } from './csp-porter-position-update-to-one-with-where-without-assignments.input';

@InputType()
export class CspPorterPositionUpdateOneRequiredWithoutAssignmentsNestedInput {

    @Field(() => CspPorterPositionCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspPorterPositionCreateWithoutAssignmentsInput)
    create?: CspPorterPositionCreateWithoutAssignmentsInput;

    @Field(() => CspPorterPositionCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspPorterPositionCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspPorterPositionCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspPorterPositionUpsertWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspPorterPositionUpsertWithoutAssignmentsInput)
    upsert?: CspPorterPositionUpsertWithoutAssignmentsInput;

    @Field(() => CspPorterPositionWhereUniqueInput, {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    connect?: Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>;

    @Field(() => CspPorterPositionUpdateToOneWithWhereWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspPorterPositionUpdateToOneWithWhereWithoutAssignmentsInput)
    update?: CspPorterPositionUpdateToOneWithWhereWithoutAssignmentsInput;
}
