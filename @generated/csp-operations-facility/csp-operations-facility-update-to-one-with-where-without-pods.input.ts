import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutPodsInput } from './csp-operations-facility-update-without-pods.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutPodsInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutPodsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutPodsInput)
    data!: CspOperationsFacilityUpdateWithoutPodsInput;
}
