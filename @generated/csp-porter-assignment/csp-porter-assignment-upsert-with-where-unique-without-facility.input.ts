import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentUpdateWithoutFacilityInput } from './csp-porter-assignment-update-without-facility.input';
import { CspPorterAssignmentCreateWithoutFacilityInput } from './csp-porter-assignment-create-without-facility.input';

@InputType()
export class CspPorterAssignmentUpsertWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspPorterAssignmentUpdateWithoutFacilityInput)
    update!: CspPorterAssignmentUpdateWithoutFacilityInput;

    @Field(() => CspPorterAssignmentCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspPorterAssignmentCreateWithoutFacilityInput)
    create!: CspPorterAssignmentCreateWithoutFacilityInput;
}
