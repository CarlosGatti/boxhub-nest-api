import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusKind } from './csp-inmate-temporary-status-kind.enum';
import { NestedEnumCspInmateTemporaryStatusKindFilter } from './nested-enum-csp-inmate-temporary-status-kind-filter.input';

@InputType()
export class EnumCspInmateTemporaryStatusKindFilter {

    @Field(() => CspInmateTemporaryStatusKind, {nullable:true})
    equals?: keyof typeof CspInmateTemporaryStatusKind;

    @Field(() => [CspInmateTemporaryStatusKind], {nullable:true})
    in?: Array<keyof typeof CspInmateTemporaryStatusKind>;

    @Field(() => [CspInmateTemporaryStatusKind], {nullable:true})
    notIn?: Array<keyof typeof CspInmateTemporaryStatusKind>;

    @Field(() => NestedEnumCspInmateTemporaryStatusKindFilter, {nullable:true})
    not?: NestedEnumCspInmateTemporaryStatusKindFilter;
}
